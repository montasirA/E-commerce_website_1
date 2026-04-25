import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atelier Noir | Luxury Fashion Commerce",
  description:
    "Premium fashion commerce experience with editorial storytelling, luxury product merchandising, and a full admin dashboard.",
  keywords: [
    "fashion ecommerce",
    "luxury fashion",
    "next.js ecommerce",
    "premium storefront"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="grain-overlay min-h-screen">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

