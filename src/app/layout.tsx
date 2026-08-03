import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cormorant, inter } from "@/lib/fonts";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { SiteFooter } from "@/components/sections/SiteFooter";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aspire MedSpa & Beauty Bar",
    template: "%s | Aspire MedSpa & Beauty Bar",
  },
  description:
    "Aspire MedSpa & Beauty Bar — refined medical aesthetics and beauty care.",
};

/** Avoid browser chrome / OS paint flashing brand navy before CSS */
export const viewport: Viewport = {
  themeColor: "#F5F4F0",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
      style={{ backgroundColor: "#F5F4F0" }}
    >
      <body
        className="flex min-h-full flex-col bg-clean-ivory font-body text-navy-charcoal antialiased"
        style={{ backgroundColor: "#F5F4F0" }}
      >
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <FinalCta />
        <SiteFooter />
      </body>
    </html>
  );
}
