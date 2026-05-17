import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NCR Security Operations",
  description: "Real-time guard management, assignments, attendance, and monitoring."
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
