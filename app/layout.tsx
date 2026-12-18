import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FRAME Studio — Video editing and post-production",
  description: "Video editing for creators and brands. Long-form edits, short-form videos and post-production.",
  applicationName: "FRAME Studio",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "FRAME Studio" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}