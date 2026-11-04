import type { Metadata, Viewport } from "next";
import "../globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { rootMetadata, rootViewport } from "@/lib/seo";

export const metadata: Metadata = rootMetadata("vi");
export const viewport: Viewport = rootViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell locale="vi">{children}</AppShell>;
}
