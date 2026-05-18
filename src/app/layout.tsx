import type { Metadata } from "next";
import "./globals.css";

import { satoshi } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Nabil Ahsan - Product Designer",
  description:
    "I love designing and building products that delight people like you and me",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full antialiased`}>
      <body className={`${satoshi.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
