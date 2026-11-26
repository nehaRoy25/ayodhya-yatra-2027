import type { Metadata } from "next";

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
  return <>{children}</>;
}
