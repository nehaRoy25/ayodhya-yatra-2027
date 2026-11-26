import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mayapur Institute | Higher Education & Training | Sri Dham Mayapur",
  description:
    "Systematic Sastric Education in Sri Dham Mayapur. In-depth study of Bhagavad-gita, Srimad-Bhagavatam, and Caitanya-caritamrta. Accredited by ISKCON BOEX. Features AI Chatbot powered by Groq LLM.",
  keywords: [
    "Mayapur Institute",
    "Bhakti Sastri",
    "Bhakti Vaibhava",
    "Bhaktivedanta",
    "ISKCON Mayapur",
    "Spiritual Education",
    "Groq Chatbot",
  ],
  icons: {
    icon: "https://mayapurinstitute.org/public/img/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="https://mayapurinstitute.org/public/img/favicon.ico" />
      </head>
      <body className="antialiased bg-[#FAF7F0]">{children}</body>
    </html>
  );
}
