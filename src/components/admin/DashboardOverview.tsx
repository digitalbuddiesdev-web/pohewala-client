"use client";

import React from "react";
import {
  ArrowUpRight,
  Building2,
  ExternalLink,
  FileText,
  Film,
  HelpCircle,
  Image as ImageIcon,
  MapPin,
  MessageSquareQuote,
  Plus,
  Users,
  Utensils,
} from "lucide-react";
import type { DashboardStats } from "./types";

type NavKey =
  | "dashboard"
  | "leads"
  | "menu"
  | "branches"
  | "blogs"
  | "testimonials"
  | "gallery"
  | "faqs"
  | "instagram";

interface DashboardOverviewProps {
  stats: DashboardStats | null;
  onNavigate: (tab: NavKey) => void;
}

const STATUS_KEYS = ["new", "contacted", "qualified", "converted", "closed"] as const;

export function DashboardOverview({ stats, onNavigate }: DashboardOverviewProps) {
  const totalLeads = stats?.leadsTotal ?? 0;
  const newLeads = stats?.leadsNew ?? 0;
  const franchiseLeads = stats?.franchiseLeads ?? 0;
  const menuCount = stats?.menuCount ?? 0;
  const branchCount = stats?.branchCount ?? 0;
  const blogCount = stats?.blogCount ?? 0;
  const testimonialCount = stats?.testimonialCount ?? 0;

  const byType = stats?.leadsByType ?? { franchise: 0, contact: 0, enquiry: 0 };
  const byStatus = stats?.leadsByStatus ?? {
    new: 0,
    contacted: 0,
    qualified: 0,
    converted: 0,
    closed: 0,
  };
  const recentLeads = stats?.recentLeads ?? [];

  const maxStatusCount = Math.max(1, ...STATUS_KEYS.map((k) => byStatus[k] ?? 0));

  const typeTotal = Math.max(1, (byType.franchise ?? 0) + (byType.contact ?? 0) + (byType.enquiry ?? 0));
  const franchisePct = Math.round(((byType.franchise ?? 0) / typeTotal) * 100);
  const contactPct = Math.round(((byType.contact ?? 0) / typeTotal) * 100);
  const enquiryPct = Math.max(0, 100 - franchisePct - contactPct);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const seg1 = (franchisePct / 100) * circumference;
  const seg2 = (contactPct / 100) * circumference;
  const seg3 = (enquiryPct / 100) * circumference;

  const kpis = [
    {
      label: "Total Leads",
      value: totalLeads,
      badge: `${newLeads} new`,
      icon: <Users className="w-4 h-4 text-[#171717]" />,
      onClick: () => onNavigate("leads"),
    },
    {
      label: "Franchise Inquiries",
      value: franchiseLeads,
      badge: `${franchisePct}% share`,
      icon: <Building2 className="w-4 h-4 text-[#171717]" />,
      onClick: () => onNavigate("leads"),
    },
    {
      label: "Menu Items",
      value: menuCount,
      badge: "Live on site",
      icon: <Utensils className="w-4 h-4 text-[#171717]" />,
      onClick: () => onNavigate("menu"),
    },
    {
      label: "Active Branches",
      value: branchCount,
      badge: "Outlets",
      icon: <MapPin className="w-4 h-4 text-[#171717]" />,
      onClick: () => onNavigate("branches"),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#171717] border border-[#FCEE58]/25 rounded-2xl p-6 shadow-md">
        <div>
          <h2 className="text-2xl font-bold text-[#FCEE58] normal-case font-sans">
            Welcome back, Pohewala Admin!
          </h2>
          <p className="text-sm text-[#b5b5b5] mt-1">
            Here&apos;s what&apos;s happening across your leads, menu, outlets, and website content today.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#242424] border border-[#858585]/40 text-[#f2f2f2] hover:border-[#FCEE58] hover:text-[#FCEE58] transition"
          >
            <ExternalLink className="w-4 h-4" /> View Website
          </a>
          <button
            onClick={() => onNavigate("menu")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Menu Item
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((card) => (
          <button
            key={card.label}
            onClick={card.onClick}
            className="text-left bg-[#171717] rounded-2xl p-5 shadow-md transition cursor-pointer border border-[#858585]/30 hover:border-[#FCEE58]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium text-[#b5b5b5]">
                <span className="w-8 h-8 rounded-lg bg-[#FCEE58] flex items-center justify-center">
                  {card.icon}
                </span>
                <span>{card.label}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#858585]" />
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="text-3xl font-extrabold text-[#f2f2f2]">{card.value}</span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FCEE58] text-[#171717]">
                {card.badge}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Middle 3-Column Bento Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Pipeline Performance Bar Chart */}
        <div className="lg:col-span-5 bg-[#171717] border border-[#858585]/30 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-[#FCEE58] normal-case font-sans">
                Lead Pipeline Status
              </h3>
              <p className="text-xs text-[#858585]">Distribution across CRM stages</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#242424] text-[#FCEE58] border border-[#FCEE58]/30">
              Live DB
            </span>
          </div>

          <div className="grid grid-cols-5 gap-3 items-end h-44 pt-4">
            {STATUS_KEYS.map((key) => {
              const count = byStatus[key] ?? 0;
              const heightPct = Math.max(14, Math.round((count / maxStatusCount) * 100));
              const isHighlight = key === "new" || key === "converted";
              return (
                <div key={key} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-xs font-bold text-[#f2f2f2]">{count}</span>
                  <div className="w-full max-w-[44px] h-28 bg-[#262626] rounded-xl flex items-end overflow-hidden">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-xl transition-all ${
                        isHighlight ? "bg-[#FCEE58]" : "bg-[#858585]"
                      }`}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[#b5b5b5] capitalize truncate max-w-full">
                    {key}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Enquiry Sources Donut */}
        <div className="lg:col-span-4 bg-[#171717] border border-[#858585]/30 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-[#FCEE58] normal-case font-sans">
              Enquiry Types
            </h3>
            <p className="text-xs text-[#858585]">Franchise vs Contact vs Modal</p>
          </div>

          <div className="flex items-center justify-center my-4">
            <div className="relative w-36 h-36">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                <circle cx="70" cy="70" r={radius} fill="none" stroke="#2a2a2a" strokeWidth="18" />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#FCEE58"
                  strokeWidth="18"
                  strokeDasharray={`${seg1} ${circumference}`}
                  strokeDashoffset="0"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#858585"
                  strokeWidth="18"
                  strokeDasharray={`${seg2} ${circumference}`}
                  strokeDashoffset={-seg1}
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#525252"
                  strokeWidth="18"
                  strokeDasharray={`${seg3} ${circumference}`}
                  strokeDashoffset={-(seg1 + seg2)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-[#f2f2f2]">{totalLeads}</span>
                <span className="text-[11px] text-[#858585]">Leads</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-[#242424] rounded-xl p-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FCEE58] mr-1" />
              <div className="font-bold text-[#f2f2f2]">{byType.franchise ?? 0}</div>
              <div className="text-[10px] text-[#858585]">Franchise</div>
            </div>
            <div className="bg-[#242424] rounded-xl p-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#858585] mr-1" />
              <div className="font-bold text-[#f2f2f2]">{byType.contact ?? 0}</div>
              <div className="text-[10px] text-[#858585]">Contact</div>
            </div>
            <div className="bg-[#242424] rounded-xl p-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#525252] mr-1" />
              <div className="font-bold text-[#f2f2f2]">{byType.enquiry ?? 0}</div>
              <div className="text-[10px] text-[#858585]">Enquiry</div>
            </div>
          </div>
        </div>

        {/* Website Content Modules */}
        <div className="lg:col-span-3 bg-[#171717] border border-[#858585]/30 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div className="mb-3">
            <h3 className="text-base font-bold text-[#FCEE58] normal-case font-sans">
              Website CMS
            </h3>
            <p className="text-xs text-[#858585]">Live parent site modules</p>
          </div>

          <div className="space-y-2">
            {[
              { label: "Menu Dishes", count: menuCount, tab: "menu" as NavKey, icon: <Utensils className="w-4 h-4" /> },
              { label: "Store Outlets", count: branchCount, tab: "branches" as NavKey, icon: <MapPin className="w-4 h-4" /> },
              { label: "Gallery Photos", count: stats?.galleryCount ?? 0, tab: "gallery" as NavKey, icon: <ImageIcon className="w-4 h-4" /> },
              { label: "Blog Articles", count: blogCount, tab: "blogs" as NavKey, icon: <FileText className="w-4 h-4" /> },
              { label: "Customer Reviews", count: testimonialCount, tab: "testimonials" as NavKey, icon: <MessageSquareQuote className="w-4 h-4" /> },
              { label: "FAQs", count: stats?.faqCount ?? 0, tab: "faqs" as NavKey, icon: <HelpCircle className="w-4 h-4" /> },
              { label: "Instagram Reels", count: stats?.instagramCount ?? 0, tab: "instagram" as NavKey, icon: <Film className="w-4 h-4" /> },
            ].map((mod) => (
              <button
                key={mod.label}
                onClick={() => onNavigate(mod.tab)}
                className="w-full text-left p-2.5 rounded-xl bg-[#242424] hover:bg-[#FCEE58] hover:text-[#171717] text-[#f2f2f2] transition flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#171717] text-[#FCEE58] flex items-center justify-center">
                    {mod.icon}
                  </span>
                  <span className="text-xs font-semibold">{mod.label}</span>
                </div>
                <span className="text-sm font-extrabold text-[#FCEE58] group-hover:text-[#171717]">
                  {mod.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Leads Table + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-[#171717] border border-[#858585]/30 rounded-2xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-[#FCEE58] normal-case font-sans">
              Recent Leads
            </h3>
            <button
              onClick={() => onNavigate("leads")}
              className="text-xs font-bold text-[#FCEE58] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          {recentLeads.length === 0 ? (
            <p className="text-sm text-[#858585] py-8 text-center">
              No enquiries received yet. Submissions from your website will appear here automatically.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#858585]/25 text-[11px] uppercase text-[#858585]">
                    <th className="py-2.5 pr-4">Lead</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">City</th>
                    <th className="py-2.5 pl-3 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#858585]/20">
                  {recentLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-[#242424]">
                      <td className="py-3 pr-4">
                        <div className="font-semibold text-[#f2f2f2]">{lead.name}</div>
                        <div className="text-xs text-[#858585]">{lead.phone}</div>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#262626] text-[#d4d4d4]">
                          {lead.type}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#FCEE58] text-[#171717]">
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs text-[#858585]">{lead.city || "—"}</td>
                      <td className="py-3 pl-3 text-right text-xs text-[#858585] whitespace-nowrap">
                        {new Date(lead.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-[#171717] border border-[#858585]/30 rounded-2xl p-6 shadow-md flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-[#FCEE58] normal-case font-sans">
              Quick Actions
            </h3>
            <p className="text-xs text-[#858585] mt-0.5">
              Common management shortcuts
            </p>
            <div className="mt-4 space-y-2.5">
              <button
                onClick={() => onNavigate("menu")}
                className="w-full text-left p-3 rounded-xl bg-[#242424] border border-[#858585]/25 hover:border-[#FCEE58] transition cursor-pointer"
              >
                <div className="text-xs font-bold text-[#f2f2f2]">Upload Menu Photos &amp; Prices</div>
                <div className="text-[11px] text-[#858585]">Add dish images and update variants live</div>
              </button>
              <button
                onClick={() => onNavigate("branches")}
                className="w-full text-left p-3 rounded-xl bg-[#242424] border border-[#858585]/25 hover:border-[#FCEE58] transition cursor-pointer"
              >
                <div className="text-xs font-bold text-[#f2f2f2]">Add New Pohewala Outlet</div>
                <div className="text-[11px] text-[#858585]">Update store locator &amp; GPS coordinates</div>
              </button>
              <button
                onClick={() => onNavigate("blogs")}
                className="w-full text-left p-3 rounded-xl bg-[#242424] border border-[#858585]/25 hover:border-[#FCEE58] transition cursor-pointer"
              >
                <div className="text-xs font-bold text-[#f2f2f2]">Publish SEO Blog Story</div>
                <div className="text-[11px] text-[#858585]">Upload cover photo &amp; publish article</div>
              </button>
            </div>
          </div>

          <button
            onClick={() => onNavigate("leads")}
            className="w-full py-2.5 rounded-xl text-sm font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition cursor-pointer"
          >
            Open Leads Pipeline
          </button>
        </div>
      </div>
    </div>
  );
}
