// app/layout.tsx
import "./globals.css";
import Header from "./components/Header";
import React from "react";

export const metadata = {
  title: "My Streaming Dashboard",
  description:
    "A simplified streaming dashboard built with Next.js 14 and TMDB",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="pt-20 min-h-screen">{children}</main>
      </body>
    </html>
  );
}
