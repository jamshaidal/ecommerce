import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FloatingWhatsApp } from "@/components/shared/floating-whatsapp";
import { PageTransition } from "@/components/shared/page-transition";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio Commerce",
  description: "Modern full-stack eCommerce storefront with admin dashboard.",
  icons: {
    icon: "/brand-mark.svg",
    shortcut: "/brand-mark.svg",
    apple: "/brand-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
