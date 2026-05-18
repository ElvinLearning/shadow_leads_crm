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
        <CozyPublicHeader />
        {children}
      </body>
    </html>
  );
}
