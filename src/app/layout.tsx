import type { Metadata } from "next";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-body text-navy-charcoal antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <FinalCta />
        <SiteFooter />
      </body>
    </html>
  );
}
