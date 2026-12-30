"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit3, Loader2, Plus, Star, Trash2, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { TestimonialRecord } from "./types";

export function TestimonialsTab({ onChanged }: { onChanged: () => void }) {
  const [items, setItems] = useState<TestimonialRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialRecord | null>(null);
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("Google Review");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ testimonials: TestimonialRecord[] }>("/api/testimonials?all=true");
      setItems(data.testimonials);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setDesignation("Google Review");
    setMessage("");
    setRating(5);
    setIsPublished(true);
    setModalOpen(true);
  };

  const openEdit = (t: TestimonialRecord) => {
    setEditing(t);
    setName(t.name);
    setDesignation(t.designation);
    setMessage(t.message);
    setRating(t.rating);
    setIsPublished(t.is_published);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = { name, designation, message, rating, is_published: isPublished };
    try {
      if (editing) {
        await apiFetch(`/api/testimonials/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/testimonials", { method: "POST", body: JSON.stringify(payload) });
      }
      setModalOpen(false);
      await load();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save testimonial.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this testimonial?")) return;
    await apiFetch(`/api/testimonials/${id}`, { method: "DELETE" });
    await load();
    onChanged();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div>
          <h2 className="text-base font-bold text-[#FCEE58] normal-case font-sans">Customer Testimonials</h2>
          <p className="text-xs text-[#b5b5b5]">Manage customer reviews shown on the homepage.</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      {loading ? (
        <div className="bg-[#171717] rounded-2xl flex justify-center py-12 text-[#FCEE58] shadow-md">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((t) => (
            <div key={t.id} className="bg-[#171717] border border-[#858585]/30 rounded-2xl p-5 shadow-md flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-[#f2f2f2] normal-case font-sans">{t.name}</h4>
                    <p className="text-xs text-[#858585]">{t.designation}</p>
                  </div>
                  <div className="flex items-center gap-0.5 bg-[#242424] px-2.5 py-1 rounded-full border border-[#FCEE58]/30">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#FCEE58] text-[#FCEE58]" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#d4d4d4] mt-3 leading-relaxed">{t.message}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#858585]/20">
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    t.is_published
                      ? "bg-emerald-950 text-emerald-300 border border-emerald-500/40"
                      : "bg-[#262626] text-[#858585]"
                  }`}
                >
                  {t.is_published ? "Published" : "Hidden"}
                </span>
                <div>
                  <button onClick={() => openEdit(t)} className="p-1.5 text-[#b5b5b5] hover:text-[#FCEE58] cursor-pointer">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(t.id)} className="p-1.5 text-[#858585] hover:text-red-400 ml-1 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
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
                {editing ? "Edit Testimonial" : "New Testimonial"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#858585] hover:text-[#FCEE58] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Customer Name" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <input required value={designation} onChange={(e) => setDesignation(e.target.value)} placeholder="Source (e.g. Google Review)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <textarea required rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Review message..." className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#FCEE58]">
                Rating:
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="ml-2 bg-[#242424] border border-[#858585]/40 rounded-lg px-2 py-1 text-[#f2f2f2]">
                  {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm font-medium text-[#f2f2f2] cursor-pointer">
                <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
                Published
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer">Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer">
                {saving ? "Saving..." : "Save Review"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
