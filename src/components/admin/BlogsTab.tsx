"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit3, Loader2, Plus, Trash2, X } from "lucide-react";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import { ImageUploadField } from "./ImageUploadField";
import type { BlogRecord } from "./types";

export function BlogsTab({ onChanged }: { onChanged: () => void }) {
  const [blogs, setBlogs] = useState<BlogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BlogRecord | null>(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("Aarav Sharma");
  const [image, setImage] = useState("/gallary/tarri poha.webp");
  const [publishedDate, setPublishedDate] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ blogs: BlogRecord[] }>("/api/blogs?all=true");
      setBlogs(data.blogs);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setAuthor("Aarav Sharma");
    setImage("/gallary/tarri poha.webp");
    setPublishedDate(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
    setExcerpt("");
    setBodyText("");
    setIsPublished(true);
    setModalOpen(true);
  };

  const openEdit = (b: BlogRecord) => {
    setEditing(b);
    setTitle(b.title);
    setAuthor(b.author);
    setImage(b.image);
    setPublishedDate(b.published_date);
    setExcerpt(b.excerpt);
    setBodyText(Array.isArray(b.body) ? b.body.join("\n\n") : "");
    setIsPublished(b.is_published);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title,
      author,
      image,
      published_date: publishedDate,
      excerpt,
      body: bodyText.split(/\n+/).map((s) => s.trim()).filter(Boolean),
      is_published: isPublished,
    };
    try {
      if (editing) {
        await apiFetch(`/api/blogs/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/blogs", { method: "POST", body: JSON.stringify(payload) });
      }
      setModalOpen(false);
      await load();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save blog.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this blog post?")) return;
    await apiFetch(`/api/blogs/${id}`, { method: "DELETE" });
    await load();
    onChanged();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div>
          <h2 className="text-base font-bold text-[#FCEE58] normal-case font-sans">Blog Articles</h2>
          <p className="text-xs text-[#b5b5b5]">Publish and edit SEO stories with cover images.</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> New Blog Post
        </button>
      </div>

      {loading ? (
        <div className="bg-[#171717] rounded-2xl flex justify-center py-12 text-[#FCEE58] shadow-md">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : (
        <div className="bg-[#171717] border border-[#858585]/30 rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#858585]/25 bg-[#202020] text-[11px] uppercase text-[#FCEE58]">
                  <th className="py-3.5 px-4">Cover</th>
                  <th className="py-3.5 px-4">Title</th>
                  <th className="py-3.5 px-4">Author</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#858585]/20 text-[#f2f2f2]">
                {blogs.map((b) => (
                  <tr key={b.id} className="hover:bg-[#242424]">
                    <td className="py-3 px-4">
                      <div className="w-14 h-10 rounded-lg overflow-hidden bg-[#242424] border border-[#858585]/35">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={resolveImageUrl(b.image)} alt={b.title} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="py-3 px-4 font-bold max-w-md">{b.title}</td>
                    <td className="py-3 px-4 text-xs text-[#b5b5b5]">{b.author}</td>
                    <td className="py-3 px-4 text-xs text-[#858585] whitespace-nowrap">{b.published_date}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          b.is_published
                            ? "bg-emerald-950 text-emerald-300 border border-emerald-500/40"
                            : "bg-[#262626] text-[#858585]"
                        }`}
                      >
                        {b.is_published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button onClick={() => openEdit(b)} className="p-1.5 text-[#b5b5b5] hover:text-[#FCEE58] cursor-pointer">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(b.id)} className="p-1.5 text-[#858585] hover:text-red-400 ml-1 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-lg w-full p-6 space-y-3 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#FCEE58] normal-case font-sans">
                {editing ? "Edit Blog Post" : "New Blog Post"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#858585] hover:text-[#FCEE58] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <ImageUploadField label="Cover Image" value={image} onChange={setImage} />
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Article Title" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <div className="grid grid-cols-2 gap-3">
              <input required value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
              <input value={publishedDate} onChange={(e) => setPublishedDate(e.target.value)} placeholder="Date (e.g. 5 December 2026)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            </div>
            <textarea required rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Short excerpt..." className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <textarea required rows={5} value={bodyText} onChange={(e) => setBodyText(e.target.value)} placeholder="Article paragraphs (separate with blank line)..." className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <label className="flex items-center gap-2 text-sm font-medium text-[#f2f2f2] cursor-pointer">
              <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
              Published
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer">Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer">
                {saving ? "Saving..." : "Save Post"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
