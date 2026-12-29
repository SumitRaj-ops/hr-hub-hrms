import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HR HUB | Human Resource Management",
  description: "HR HUB single-company human resource management system."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
