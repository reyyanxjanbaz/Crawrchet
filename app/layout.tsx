import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crawrchet | Handmade Crochet Studio",
  description:
    "An immersive crochet-themed showcase for handmade bags, plushies, gifts, and cozy pieces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
