// Root layout for Next.js App Router
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "seekar web",
  description: "Next.js frontend for the seekar monorepo",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
