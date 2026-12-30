"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Download, Edit3, Loader2, Search, Trash2, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { LeadRecord, LeadStatus } from "./types";

const STATUS_OPTIONS: LeadStatus[] = ["new", "contacted", "qualified", "converted", "closed"];

const STATUS_BADGE: Record<LeadStatus, string> = {
  new: "bg-[#FCEE58] text-[#171717] border-[#FCEE58]",
  contacted: "bg-blue-950 text-blue-300 border-blue-500/40",
  qualified: "bg-purple-950 text-purple-300 border-purple-500/40",
  converted: "bg-emerald-950 text-emerald-300 border-emerald-500/40",
  closed: "bg-[#262626] text-[#b5b5b5] border-[#858585]/40",
};

export function LeadsTab({
  onChanged,
  initialQuery = "",
}: {
  onChanged: () => void;
  initialQuery?: string;
}) {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [query, setQuery] = useState(initialQuery);
  const [editing, setEditing] = useState<LeadRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [saving, setSaving] = useState(false);

  const loadLeads = useCallback(async () => {
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (typeFilter) params.set("type", typeFilter);
      if (statusFilter) params.set("status", statusFilter);
      if (query.trim()) params.set("q", query.trim());
      const data = await apiFetch<{
        leads: LeadRecord[];
        total: number;
        totalPages: number;
      }>(`/api/leads?${params.toString()}`);
      setLeads(data.leads);
      setTotal(data.total);
      setTotalPages(data.totalPages);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load leads.");
    } finally {
      setLoading(false);
    }
  }, [page, typeFilter, statusFilter, query]);

  useEffect(() => {
    void Promise.resolve().then(loadLeads);
  }, [loadLeads]);

  const handleStatusChange = async (id: number, status: LeadStatus) => {
    try {
      await apiFetch(`/api/leads/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to update status.");
    }
  };

  const handleSaveNotes = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await apiFetch<{ lead: LeadRecord }>(`/api/leads/${editing.id}`, {
        method: "PATCH",
        body: JSON.stringify({ notes: notesDraft, status: editing.status }),
      });
      setLeads((prev) => prev.map((l) => (l.id === editing.id ? res.lead : l)));
      setEditing(null);
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save notes.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this lead permanently?")) return;
    try {
      await apiFetch(`/api/leads/${id}`, { method: "DELETE" });
      await loadLeads();
      onChanged();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete lead.");
    }
  };

  const exportCsv = () => {
    const header = ["ID", "Type", "Status", "Name", "Email", "Phone", "City", "Subject", "Message", "Notes", "Created At"];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = leads.map((l) =>
      [l.id, l.type, l.status, l.name, l.email, l.phone, l.city, l.subject, l.message, l.notes, l.created_at]
        .map(esc)
        .join(",")
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pohewala-leads-page-${page}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-4 shadow-md">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setPage(1);
                setQuery(e.target.value);
              }}
              placeholder="Search name, email, phone, city..."
              className="w-full bg-[#242424] border border-[#858585]/35 rounded-xl pl-9 pr-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585] focus:outline-none focus:border-[#FCEE58]"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => {
              setPage(1);
              setTypeFilter(e.target.value);
            }}
            className="bg-[#242424] border border-[#858585]/35 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]"
          >
            <option value="">All Types</option>
            <option value="franchise">Franchise</option>
            <option value="contact">Contact</option>
            <option value="enquiry">Enquiry</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => {
              setPage(1);
              setStatusFilter(e.target.value);
            }}
            className="bg-[#242424] border border-[#858585]/35 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]"
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={exportCsv}
          disabled={leads.length === 0}
          className="inline-flex items-center gap-2 bg-[#FCEE58] text-[#171717] font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-[#e5d745] transition cursor-pointer disabled:opacity-40 shadow-xs"
        >
          <Download className="w-4 h-4" />
          Export CSV ({total})
        </button>
      </div>

      {error && (
        <div className="bg-red-950/80 border border-red-500/40 text-red-200 text-sm rounded-2xl p-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-[#171717] rounded-2xl flex items-center justify-center py-16 text-[#FCEE58] shadow-md">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : leads.length === 0 ? (
        <div className="bg-[#171717] rounded-2xl p-12 text-center text-[#858585] shadow-md">
          No leads found matching your filters.
        </div>
      ) : (
        <div className="bg-[#171717] border border-[#858585]/30 rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#858585]/25 bg-[#202020] text-[11px] uppercase tracking-wider text-[#FCEE58]">
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">City / Subject</th>
                  <th className="py-3.5 px-4">Message / Notes</th>
                  <th className="py-3.5 px-4">Received</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#858585]/20 text-[#f2f2f2]">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#242424] align-top">
                    <td className="py-3.5 px-4">
                      <span className="inline-block text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#262626] text-[#d4d4d4]">
                        {lead.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                        className={`text-xs font-bold uppercase px-2.5 py-1 rounded-full border cursor-pointer ${STATUS_BADGE[lead.status]}`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s} className="bg-[#171717] text-[#f2f2f2]">
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-[#f2f2f2]">{lead.name}</div>
                      <div className="text-xs text-[#b5b5b5]">{lead.phone}</div>
                      <div className="text-xs text-[#858585]">{lead.email}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#b5b5b5]">
                      {lead.city && <div>City: {lead.city}</div>}
                      {lead.subject && <div className="text-[#f2f2f2] font-semibold mt-0.5">{lead.subject}</div>}
                      {lead.extra && <div className="mt-0.5">{lead.extra}</div>}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs text-xs text-[#d4d4d4]">
                      {lead.message && <p className="line-clamp-2 text-[#b5b5b5]">{lead.message}</p>}
                      {lead.notes && (
                        <p className="mt-1 text-[#171717] font-semibold bg-[#FCEE58] rounded-lg px-2.5 py-1">
                          Note: {lead.notes}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#858585] whitespace-nowrap">
                      {new Date(lead.created_at).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => {
                          setEditing(lead);
                          setNotesDraft(lead.notes || "");
                        }}
                        className="p-1.5 text-[#b5b5b5] hover:text-[#FCEE58] transition cursor-pointer"
                        title="Edit Notes & Status"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(lead.id)}
                        className="p-1.5 text-[#858585] hover:text-red-400 transition cursor-pointer ml-1"
                        title="Delete Lead"
                      >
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

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[#171717] font-bold pt-2">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3.5 py-1.5 rounded-xl bg-[#171717] text-[#FCEE58] disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3.5 py-1.5 rounded-xl bg-[#171717] text-[#FCEE58] disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveNotes}
            className="bg-[#171717] border-2 border-[#FCEE58] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#FCEE58] normal-case font-sans">
                Update Lead: {editing.name}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-[#858585] hover:text-[#FCEE58] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#FCEE58] mb-1">Status</label>
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value as LeadStatus })
                }
                className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2]"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#FCEE58] mb-1">
                Internal CRM Notes
              </label>
              <textarea
                rows={4}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Call summary, follow-up date, franchise location interest..."
                className="w-full bg-[#242424] border border-[#858585]/40 rounded-xl px-3 py-2 text-sm text-[#f2f2f2] placeholder-[#858585]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#262626] text-[#d4d4d4] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
