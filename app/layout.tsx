import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "King Carlos A. Maale — Computer Engineering Student",
  description:
    "Portfolio of King Carlos A. Maale, a fourth-year Computer Engineering student at Dr. Yanga’s Colleges, Inc.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
