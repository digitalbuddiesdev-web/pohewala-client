"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Bell,
  ExternalLink,
  FileText,
  Film,
  HelpCircle,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  LogOut,
  MapPin,
  Menu,
  MessageSquareQuote,
  Search,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { DashboardOverview } from "@/components/admin/DashboardOverview";
import { LeadsTab } from "@/components/admin/LeadsTab";
import { MenuTab } from "@/components/admin/MenuTab";
import { BranchesTab } from "@/components/admin/BranchesTab";
import { BlogsTab } from "@/components/admin/BlogsTab";
import { TestimonialsTab } from "@/components/admin/TestimonialsTab";
import { GalleryTab } from "@/components/admin/GalleryTab";
import { FaqsTab } from "@/components/admin/FaqsTab";
import { InstagramTab } from "@/components/admin/InstagramTab";
import type { DashboardStats } from "@/components/admin/types";

type NavKey =
  | "dashboard"
  | "leads"
  | "menu"
  | "branches"
  | "gallery"
  | "blogs"
  | "testimonials"
  | "faqs"
  | "instagram";

const NAV_ITEMS: { key: NavKey; label: string; icon: React.ReactNode }[] = [
  { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
  { key: "leads", label: "Leads CRM", icon: <Users className="w-4 h-4" /> },
  { key: "menu", label: "Menu Items", icon: <Utensils className="w-4 h-4" /> },
  { key: "branches", label: "Branches", icon: <MapPin className="w-4 h-4" /> },
  { key: "gallery", label: "Gallery", icon: <ImageIcon className="w-4 h-4" /> },
  { key: "blogs", label: "Blogs", icon: <FileText className="w-4 h-4" /> },
  { key: "testimonials", label: "Testimonials", icon: <MessageSquareQuote className="w-4 h-4" /> },
  { key: "faqs", label: "FAQs", icon: <HelpCircle className="w-4 h-4" /> },
  { key: "instagram", label: "Instagram Reels", icon: <Film className="w-4 h-4" /> },
];

export default function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<NavKey>("dashboard");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  const loadStats = useCallback(async () => {
    try {
      const data = await apiFetch<DashboardStats>("/api/dashboard/stats");
      setStats(data);
    } catch {
      // ignore if stats fail
    }
  }, []);

  const checkSession = useCallback(async () => {
    try {
      const res = await apiFetch<{ authenticated: boolean }>("/api/admin/me");
      setAuthed(res.authenticated);
      if (res.authenticated) {
        await loadStats();
      }
    } catch {
      setAuthed(false);
    } finally {
      setCheckingAuth(false);
    }
  }, [loadStats]);

  useEffect(() => {
    void Promise.resolve().then(checkSession);
  }, [checkSession]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      await apiFetch("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      });
      setAuthed(true);
      setPassword("");
      await loadStats();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Invalid password.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await apiFetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    setAuthed(false);
    setStats(null);
  };

  if (checkingAuth) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-[#858585]">
        <div className="bg-[#171717] border border-[#FCEE58]/40 rounded-2xl p-6 shadow-xl flex items-center gap-3 text-[#FCEE58]">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span className="font-semibold text-sm">Loading Pohewala CRM...</span>
        </div>
      </section>
    );
  }

  if (!authed) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4 bg-[#858585]">
        <div className="bg-[#171717] rounded-3xl border-2 border-[#FCEE58] p-8 shadow-2xl w-full max-w-md">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#FCEE58] flex items-center justify-center font-black text-[#171717] text-lg shadow-sm">
              P
            </div>
            <span className="font-extrabold text-2xl text-[#FCEE58] tracking-tight">
              Pohewala CRM
            </span>
          </div>
          <p className="text-sm text-[#858585] text-center">
            Sign in to manage leads, menu photos, branches, blogs &amp; reviews
          </p>

          {loginError && (
            <p className="mt-5 text-sm text-red-300 bg-red-950/70 border border-red-500/40 rounded-xl px-4 py-2.5 text-center">
              {loginError}
            </p>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-[#FCEE58] mb-1.5">
                Admin Password
              </label>
              <input
                id="password"
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#242424] border border-[#858585]/50 rounded-xl px-4 py-3 text-sm text-[#f2f2f2] placeholder-[#858585] focus:outline-none focus:border-[#FCEE58] focus:ring-2 focus:ring-[#FCEE58]/40"
                placeholder="Enter admin password"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[#FCEE58] hover:bg-[#e5d745] text-[#171717] font-bold py-3 rounded-xl transition cursor-pointer disabled:opacity-50 shadow-sm"
            >
              {loggingIn ? "Signing In..." : "Sign In to CRM"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const currentNav = NAV_ITEMS.find((n) => n.key === activeTab) ?? NAV_ITEMS[0];

  const getBadge = (key: NavKey): number | undefined => {
    if (!stats) return undefined;
    if (key === "leads") return stats.leadsNew || stats.leadsTotal;
    if (key === "menu") return stats.menuCount;
    if (key === "branches") return stats.branchCount;
    if (key === "gallery") return stats.galleryCount;
    if (key === "blogs") return stats.blogCount;
    if (key === "testimonials") return stats.testimonialCount;
    if (key === "faqs") return stats.faqCount;
    if (key === "instagram") return stats.instagramCount;
    return undefined;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#171717] border-r border-[#FCEE58]/20">
      {/* Brand */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#858585]/25 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FCEE58] flex items-center justify-center font-black text-[#171717] text-base shadow-xs">
            P
          </div>
          <div>
            <div className="font-extrabold text-sm text-[#FCEE58] leading-tight">Pohewala</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#858585]">
              CRM Portal
            </div>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-[#858585] hover:text-[#FCEE58]"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.key;
          const badge = getBadge(item.key);
          return (
            <button
              key={item.key}
              onClick={() => {
                setActiveTab(item.key);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                isActive
                  ? "bg-[#FCEE58] text-[#171717] shadow-xs"
                  : "text-[#d4d4d4] hover:bg-[#262626] hover:text-[#FCEE58]"
              }`}
            >
              <span className="flex items-center gap-3">
                {item.icon}
                {item.label}
              </span>
              {badge !== undefined && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? "bg-[#171717] text-[#FCEE58]" : "bg-[#262626] text-[#FCEE58]"
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile & Logout */}
      <div className="p-3 border-t border-[#858585]/25 shrink-0">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#242424] border border-[#858585]/25">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#FCEE58] text-[#171717] flex items-center justify-center font-bold text-xs shrink-0">
              PA
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#f2f2f2] truncate">Pohewala Admin</div>
              <div className="text-[11px] text-[#858585] truncate">Supabase Live</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-2 rounded-lg text-[#858585] hover:text-red-400 hover:bg-[#171717] transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#858585]">
      {/* Strictly Fixed Desktop Left Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-[#171717]/60"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Right Main Area */}
      <div className="lg:pl-64 min-h-screen flex flex-col">
        {/* Sticky Top Bar */}
        <header className="h-16 bg-[#171717] border-b border-[#FCEE58]/20 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#FCEE58] hover:bg-[#262626] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-[#FCEE58] normal-case font-sans">
              {currentNav.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block w-64">
              <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && globalSearch.trim()) {
                    setActiveTab("leads");
                  }
                }}
                placeholder="Search leads..."
                className="w-full bg-[#242424] border border-[#858585]/35 rounded-xl pl-9 pr-3 py-2 text-xs text-[#f2f2f2] placeholder-[#858585] focus:outline-none focus:border-[#FCEE58]"
              />
            </div>

            <button
              onClick={() => setActiveTab("leads")}
              className="relative p-2 rounded-xl border border-[#858585]/35 text-[#FCEE58] hover:bg-[#262626] transition cursor-pointer"
              title="New Leads"
            >
              <Bell className="w-4 h-4" />
              {(stats?.leadsNew ?? 0) > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FCEE58] text-[#171717] text-[10px] font-extrabold flex items-center justify-center">
                  {stats?.leadsNew}
                </span>
              )}
            </button>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FCEE58] text-[#171717] hover:bg-[#e5d745] transition"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Live Site
            </a>
          </div>
        </header>

        {/* Main Workspace Canvas (Always #858585 background) */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto bg-[#858585]">
          {activeTab === "dashboard" && (
            <DashboardOverview stats={stats} onNavigate={setActiveTab} />
          )}
          {activeTab === "leads" && (
            <LeadsTab onChanged={loadStats} initialQuery={globalSearch} />
          )}
          {activeTab === "menu" && <MenuTab onChanged={loadStats} />}
          {activeTab === "branches" && <BranchesTab onChanged={loadStats} />}
          {activeTab === "gallery" && <GalleryTab onChanged={loadStats} />}
          {activeTab === "blogs" && <BlogsTab onChanged={loadStats} />}
          {activeTab === "testimonials" && <TestimonialsTab onChanged={loadStats} />}
          {activeTab === "faqs" && <FaqsTab onChanged={loadStats} />}
          {activeTab === "instagram" && <InstagramTab onChanged={loadStats} />}
        </div>
      </div>
    </div>
  );
}
