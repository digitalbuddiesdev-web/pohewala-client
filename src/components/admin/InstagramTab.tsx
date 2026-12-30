"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit3, ExternalLink, Loader2, Plus, Trash2, X } from "lucide-react";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import { ImageUploadField } from "./ImageUploadField";
import type { InstagramReelRecord } from "./types";

export function InstagramTab({ onChanged }: { onChanged: () => void }) {
  const [reels, setReels] = useState<InstagramReelRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<InstagramReelRecord | null>(null);
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [reelUrl, setReelUrl] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ reels: InstagramReelRecord[] }>("/api/instagram?all=true");
      setReels(data.reels);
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
    setImageUrl("");
    setReelUrl("");
    setIsPublished(true);
    setModalOpen(true);
  };

  const openEdit = (r: InstagramReelRecord) => {
    setEditing(r);
    setTitle(r.title);
    setImageUrl(r.image_url);
    setReelUrl(r.reel_url);
    setIsPublished(r.is_published);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = { title, image_url: imageUrl.trim(), reel_url: reelUrl.trim(), is_published: isPublished };
    try {
      if (editing) {
        await apiFetch(`/api/instagram/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/instagram", { method: "POST", body: JSON.stringify(payload) });
      }
      setModalOpen(false);
      await load();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save reel.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this Instagram reel?")) return;
    await apiFetch(`/api/instagram/${id}`, { method: "DELETE" });
    await load();
    onChanged();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div>
          <h2 className="text-base font-bold text-[#FCEE58] normal-case font-sans">Instagram Reels</h2>
          <p className="text-xs text-[#b5b5b5]">Manage official @pohewalaindia_ reels and cover thumbnails.</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add Reel
        </button>
      </div>

      {loading ? (
        <div className="bg-[#171717] rounded-2xl flex justify-center py-12 text-[#FCEE58] shadow-md">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {reels.map((r) => (
            <div key={r.id} className="bg-[#171717] border border-[#858585]/30 rounded-2xl overflow-hidden shadow-md flex flex-col">
              <div className="aspect-[9/12] bg-[#242424] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveImageUrl(r.image_url)}
                  alt={r.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 space-y-2">
                <div className="text-xs font-bold text-[#f2f2f2] line-clamp-1">{r.title}</div>
                <div className="flex items-center justify-between">
                  <a
                    href={r.reel_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FCEE58] hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" /> Open
                  </a>
                  <div>
                    <button onClick={() => openEdit(r)} className="p-1 text-[#b5b5b5] hover:text-[#FCEE58] cursor-pointer">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(r.id)} className="p-1 text-[#858585] hover:text-red-400 cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-md w-full p-6 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#FCEE58] normal-case font-sans">
                {editing ? "Edit Instagram Reel" : "Add Instagram Reel"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#858585] hover:text-[#FCEE58] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <ImageUploadField label="Cover Thumbnail" value={imageUrl} onChange={setImageUrl} />
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Caption / Alt text" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <input required value={reelUrl} onChange={(e) => setReelUrl(e.target.value)} placeholder="https://www.instagram.com/..." className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <label className="flex items-center gap-2 text-sm font-medium text-[#f2f2f2] cursor-pointer">
              <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
              Published
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer">Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer">
                {saving ? "Saving..." : "Save Reel"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
