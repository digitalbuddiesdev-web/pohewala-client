"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit3, Loader2, Plus, Trash2, X } from "lucide-react";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import { ImageUploadField } from "./ImageUploadField";
import type { GalleryItemRecord } from "./types";

export function GalleryTab({ onChanged }: { onChanged: () => void }) {
  const [items, setItems] = useState<GalleryItemRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItemRecord | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"food" | "drink" | "dessert">("food");
  const [imageUrl, setImageUrl] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ items: GalleryItemRecord[] }>("/api/gallery?all=true");
      setItems(data.items);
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
    setCategory("food");
    setImageUrl("");
    setIsPublished(true);
    setModalOpen(true);
  };

  const openEdit = (g: GalleryItemRecord) => {
    setEditing(g);
    setTitle(g.title);
    setCategory(g.category);
    setImageUrl(g.image_url);
    setIsPublished(g.is_published);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      alert("Please upload or select an image.");
      return;
    }
    setSaving(true);
    const tag = category === "drink" ? "Beverage" : category === "dessert" ? "Dessert" : "Food";
    const payload = { title, category, tag, image_url: imageUrl.trim(), is_published: isPublished };
    try {
      if (editing) {
        await apiFetch(`/api/gallery/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/gallery", { method: "POST", body: JSON.stringify(payload) });
      }
      setModalOpen(false);
      await load();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save gallery photo.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this gallery photo?")) return;
    await apiFetch(`/api/gallery/${id}`, { method: "DELETE" });
    await load();
    onChanged();
  };

  const filtered = filter === "all" ? items : items.filter((i) => i.category === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: "all", label: `All (${items.length})` },
            { key: "food", label: `Food (${items.filter((i) => i.category === "food").length})` },
            { key: "drink", label: `Beverages (${items.filter((i) => i.category === "drink").length})` },
            { key: "dessert", label: `Desserts (${items.filter((i) => i.category === "dessert").length})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                filter === tab.key
                  ? "bg-[#FCEE58] text-[#171717]"
                  : "bg-[#242424] text-[#d4d4d4] hover:text-[#FCEE58]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      {loading ? (
        <div className="bg-[#171717] rounded-2xl flex justify-center py-12 text-[#FCEE58] shadow-md">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((g) => (
            <div key={g.id} className="bg-[#171717] border border-[#858585]/30 rounded-2xl overflow-hidden shadow-md flex flex-col">
              <div className="aspect-square bg-[#242424] overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveImageUrl(g.image_url)}
                  alt={g.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FCEE58] text-[#171717]">
                  {g.tag}
                </span>
              </div>
              <div className="p-3 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#f2f2f2] truncate">{g.title}</span>
                <div className="flex items-center shrink-0">
                  <button onClick={() => openEdit(g)} className="p-1 text-[#b5b5b5] hover:text-[#FCEE58] cursor-pointer">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(g.id)} className="p-1 text-[#858585] hover:text-red-400 cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#FCEE58] normal-case font-sans">
                {editing ? "Edit Gallery Photo" : "Add Gallery Photo"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#858585] hover:text-[#FCEE58] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <ImageUploadField label="Photo" value={imageUrl} onChange={setImageUrl} />
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Photo Title (e.g. Tarri Poha)" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <select value={category} onChange={(e) => setCategory(e.target.value as "food" | "drink" | "dessert")} className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]">
              <option value="food">Food</option>
              <option value="drink">Beverage</option>
              <option value="dessert">Dessert</option>
            </select>
            <label className="flex items-center gap-2 text-sm font-medium text-[#f2f2f2] cursor-pointer">
              <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
              Published on Gallery page
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer">Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer">
                {saving ? "Saving..." : "Save Photo"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
