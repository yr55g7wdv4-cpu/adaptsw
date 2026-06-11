import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AdaptSW",
  description: "AI-powered assistant for social workers, school social workers, and IIC clinicians."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

