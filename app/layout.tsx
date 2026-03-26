import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "2nd Cavalry Association — Toujours Pret",
  description: "The Second Cavalry Association — connecting troopers and veterans of America's oldest continuously active mounted regiment since 1836.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
