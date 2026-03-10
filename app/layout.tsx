import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";  // We'll create this file next

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OLAGUNJU ABDULQADRI | Developer Portfolio",
  description: "Full-stack learner building in Lagos – JavaScript, PHP, Python, Databases",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}