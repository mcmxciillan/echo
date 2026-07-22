import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import RealTimeProvider from "@/components/providers/RealTimeProvider";
import MobileNav from "@/components/navigation/MobileNav";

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
  manifest: "/manifest.json", 
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Echo",
  },
};

export const viewport = {
  themeColor: "#4B2C5E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // Optional: prevent zooming if app-like feel is desired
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
              <MobileNav />
           </RealTimeProvider>
        </Providers>
      </body>
    </html>
  );
}
