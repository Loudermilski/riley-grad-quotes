import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Congratulations Riley Loudermilk! 🎓🎬",
  description: "Share your favorite movie quotes and messages for Riley's graduation!",
  openGraph: {
    title: "Congratulations Riley Loudermilk!",
    description: "Leave a movie quote, congrats, or memory for Riley's graduation!",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-[#080810]">{children}</body>
    </html>
  );
}
