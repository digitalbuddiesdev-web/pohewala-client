import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pohewala CRM",
  description: "Pohewala internal CRM and website content management portal.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
