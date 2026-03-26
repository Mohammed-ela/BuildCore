import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildCore",
  description: "Construis ta discipline, jour après jour.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark h-full">
      <body className="min-h-full bg-background text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
