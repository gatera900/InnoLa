import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "R-seeds - Empowering Innovation, Connecting Opportunities",
  description: "A secure, transparent platform connecting RCA graduates with global donors to showcase their innovations and drive Africa's tech growth.",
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

