import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FRAME Studio — Video Editing & Post-Production",
  description: "Video editing for creators and brands. YouTube videos, short-form content, colour grading, captions and promotional edits.",
  applicationName: "FRAME Studio",
  keywords: ["video editing", "video editor", "YouTube editing", "reels editing", "post-production"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark"><body>{children}</body></html>;
}
