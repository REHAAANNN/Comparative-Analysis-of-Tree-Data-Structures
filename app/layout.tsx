import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"; // ✅ Remove .jsx

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tree",
  description: "Analysis of tree's",
};                                                                                       // gives ous idea of the web site we have created...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>            
        {children}
      </body>
    </html>
  );                         // Pick up the navbar from the component folder ans set if for all the web page we will create or get redirect to...
}

// Layout is page wich is used to set the basic layout, outlook for the web site and every page in that web site...
