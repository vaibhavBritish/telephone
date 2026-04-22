import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aura AI | Telephonic Agent SaaS",
  description: "Secure, Scalable AI Voice Agents for Business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full dark">
      <body className={`${inter.className} min-h-full bg-neutral-950 text-neutral-100 selection:bg-purple-500/30`}>
        <div className="fixed inset-0 -z-10 h-full w-full bg-[radial-gradient(#1e1e1e_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="fixed top-0 -z-10 h-full w-full bg-gradient-to-tr from-neutral-950 via-neutral-950 to-purple-900/10"></div>
        {children}
      </body>
    </html>
  );
}
