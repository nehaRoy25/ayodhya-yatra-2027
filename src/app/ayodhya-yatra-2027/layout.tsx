import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";

const editorialSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-yatra-serif",
  display: "swap",
});

const editorialSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-yatra-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Ayodhya Yatra 2027 (Damodara Month) & Ahobilam 2026 Memories | Mayapur Institute",
  description:
    "Relive sacred photographs, videos, and devotee experiences from the Ahobilam Yatra 2026, and submit your free interest registration for the upcoming Ayodhya Yatra during Damodara Month 2027.",
};

export default function AyodhyaYatraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${editorialSerif.variable} ${editorialSans.variable} yatra-editorial`}
    >
      {children}
    </div>
  );
}
