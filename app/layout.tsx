import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Builder CRM: the closer for people who can build",
  description:
    "Everyone can build now. Few people press send. Builder CRM hands you ten drafted messages every morning. You send, edit or skip.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
