import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import RealTimeProvider from "@/components/providers/RealTimeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Echo - For Clinicians",
  description: "The professional social network for mental health providers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${lora.variable} antialiased`}
      >
        <Providers>
           <RealTimeProvider>
              {children}
           </RealTimeProvider>
        </Providers>
      </body>
    </html>
  );
}
