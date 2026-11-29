import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA ÉTERNELLE | Haute Parfumerie",
  description: "An olfactory journey sculpted in light and rare botanical essences. A premium luxury fragrance experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full bg-[#0a0a08] text-[#f2efe9] antialiased selection:bg-[#c9a86a] selection:text-[#0a0a08]">
        {children}
      </body>
    </html>
  );
}
