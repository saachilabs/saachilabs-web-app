import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saachi Labs — IT Products & Services",
  description:
    "Saachi Labs builds software products and delivers IT services for growing firms. Graceful on the surface. Engineered underneath.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} antialiased`}>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
