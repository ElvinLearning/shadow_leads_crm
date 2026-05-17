import "./globals.css";
import type { Metadata } from "next";
import FormDraftGuard from "@/components/form-draft-guard";
import StorageMigrationGuard from "@/components/storage-migration-guard";
import CozyPublicHeader from "@/components/cozy-public-header";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Life OS",
  description: "Personal command center",
};

// Pages/routes that use DashboardShell and should NOT show the CozyPublicHeader
const dashboardPaths = [
  "/dashboard",
  "/command-center",
  "/calendar",
  "/shadow-operator",
  "/inbox",
  "/network",
  "/marketing",
  "/clients",
  "/cozy-leads",
  "/cozy-boss",
  "/cozy-digital-tools",
  "/jobs",
  "/weekly",
  "/weekly/review",
  "/skills",
  "/agents",
  "/approvals",
  "/collab",
  "/missions",
  "/post-ideas",
  "/scripts",
  "/projects",
  "/class",
  "/coach",
  "/digital-products",
  "/boss",
  "/barber-leads",
  "/barber-offer",
  "/barber-tools",
  "/barbershop-services",
  "/credits",
];

function shouldShowPublicHeader(pathname: string) {
  if (pathname === "/" || pathname.startsWith("/cozy-booking")) return true;
  if (pathname === "/cozy" || pathname.startsWith("/cozy/")) return true;
  if (pathname === "/service" || pathname.startsWith("/service/")) return true;
  if (pathname === "/pricing" || pathname.startsWith("/pricing/")) return true;
  if (pathname === "/portal" || pathname.startsWith("/portal/")) return true;
  if (pathname.startsWith("/client-flow-system")) return true;
  // If it's a dashboard path, hide the header
  for (const p of dashboardPaths) {
    if (pathname === p || pathname.startsWith(p + "/")) return false;
  }
  return true;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <StorageMigrationGuard />
        <FormDraftGuard />
        {children}
      </body>
    </html>
  );
}
