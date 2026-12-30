"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Edit3, Loader2, Plus, Trash2, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { FaqRecord } from "./types";

const FAQ_CATEGORIES = [
  "About Pohewala India",
  "Customer Queries",
  "Franchise Queries",
  "General Queries",
];

export function FaqsTab({ onChanged }: { onChanged: () => void }) {
  const [faqs, setFaqs] = useState<FaqRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<FaqRecord | null>(null);
  const [category, setCategory] = useState(FAQ_CATEGORIES[0]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch<{ faqs: FaqRecord[] }>("/api/faqs?all=true");
      setFaqs(data.faqs);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setCategory(FAQ_CATEGORIES[0]);
    setQuestion("");
    setAnswer("");
    setIsPublished(true);
    setModalOpen(true);
  };

  const openEdit = (f: FaqRecord) => {
    setEditing(f);
    setCategory(f.category);
    setQuestion(f.question);
    setAnswer(f.answer);
    setIsPublished(f.is_published);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = { category, question, answer, is_published: isPublished };
    try {
      if (editing) {
        await apiFetch(`/api/faqs/${editing.id}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await apiFetch("/api/faqs", { method: "POST", body: JSON.stringify(payload) });
      }
      setModalOpen(false);
      await load();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save FAQ.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this FAQ?")) return;
    await apiFetch(`/api/faqs/${id}`, { method: "DELETE" });
    await load();
    onChanged();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div>
          <h2 className="text-base font-bold text-[#FCEE58] normal-case font-sans">FAQs Manager</h2>
          <p className="text-xs text-[#b5b5b5]">Manage all Frequently Asked Questions on the /faq page.</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add FAQ
        </button>
      </div>

      {loading ? (
        <div className="bg-[#171717] rounded-2xl flex justify-center py-12 text-[#FCEE58] shadow-md">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.id} className="bg-[#171717] border border-[#858585]/30 rounded-2xl p-5 shadow-md flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#FCEE58] text-[#171717]">
                  {f.category}
                </span>
                <h4 className="font-bold text-sm text-[#f2f2f2] normal-case font-sans pt-1">{f.question}</h4>
                <p className="text-xs text-[#b5b5b5] leading-relaxed">{f.answer}</p>
              </div>
              <div className="flex items-center shrink-0">
                <button onClick={() => openEdit(f)} className="p-1.5 text-[#b5b5b5] hover:text-[#FCEE58] cursor-pointer">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(f.id)} className="p-1.5 text-[#858585] hover:text-red-400 ml-1 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-lg w-full p-6 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#FCEE58] normal-case font-sans">
                {editing ? "Edit FAQ" : "New FAQ"}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#858585] hover:text-[#FCEE58] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]">
              {FAQ_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input required value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Question" className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <textarea required rows={4} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Answer..." className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]" />
            <label className="flex items-center gap-2 text-sm font-medium text-[#f2f2f2] cursor-pointer">
              <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
              Published
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer">Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer">
                {saving ? "Saving..." : "Save FAQ"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
