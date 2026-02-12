import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Be My Valentine? 💕",
  description: "A special Valentine's Day message for someone special",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-pink-400 via-purple-400 to-red-400">
        {children}
      </body>
    </html>
  );
}
