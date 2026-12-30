export interface RecentLeadSummary {
  id: number;
  type: "contact" | "franchise" | "enquiry";
  status: LeadStatus;
  name: string;
  email: string;
  phone: string;
  city: string | null;
  created_at: string;
}

export interface DashboardStats {
  leadsTotal: number;
  leadsNew: number;
  franchiseLeads: number;
  menuCount: number;
  branchCount: number;
  blogCount: number;
  testimonialCount: number;
  galleryCount?: number;
  faqCount?: number;
  instagramCount?: number;
  leadsByType?: Record<string, number>;
  leadsByStatus?: Record<string, number>;
  recentLeads?: RecentLeadSummary[];
}

export type LeadStatus = "new" | "contacted" | "qualified" | "converted" | "closed";

export interface LeadRecord {
  id: number;
  type: "contact" | "franchise" | "enquiry";
  status: LeadStatus;
  name: string;
  email: string;
  phone: string;
  city: string | null;
  subject: string | null;
  message: string | null;
  extra: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface MenuVariant {
  label?: string;
  price: string;
}

export interface MenuItemRecord {
  id: number;
  category_key: string;
  category_title: string;
  name: string;
  image_url: string | null;
  variants: MenuVariant[];
  is_available: boolean;
  sort_order: number;
}

export interface BranchRecord {
  id: number;
  name: string;
  area: string;
  city: string;
  state_id: string;
  state_label: string;
  map_url: string | null;
  lat: number | null;
  lng: number | null;
  is_active: boolean;
}

export interface BlogRecord {
  id: number;
  title: string;
  author: string;
  image: string;
  published_date: string;
  views: number;
  comments: number;
  excerpt: string;
  body: string[];
  is_published: boolean;
}

export interface TestimonialRecord {
  id: number;
  name: string;
  designation: string;
  message: string;
  rating: number;
  is_published: boolean;
}

export interface GalleryItemRecord {
  id: number;
  title: string;
  category: "food" | "drink" | "dessert";
  tag: string;
  image_url: string;
  sort_order: number;
  is_published: boolean;
}

export interface FaqRecord {
  id: number;
  category: string;
  question: string;
  answer: string;
  sort_order: number;
  is_published: boolean;
}

export interface InstagramReelRecord {
  id: number;
  title: string;
  image_url: string;
  reel_url: string;
  sort_order: number;
  is_published: boolean;
}
