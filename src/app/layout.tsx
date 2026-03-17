import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import GlobalHeader from "@/components/layout/GlobalHeader";
import GlobalFooter from "@/components/layout/GlobalFooter";
import Preloader from "@/components/layout/Preloader";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import CustomCursor from "@/components/layout/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "NEON | Cinematic MVP",
  description: "A cinematic, brutalist MVP inspired by NEON",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${oswald.variable} antialiased bg-brand-dark text-foreground`}>
        <SmoothScrollProvider>
          <CustomCursor />
          <Preloader />
          <GlobalHeader />
          <main className="min-h-screen">
            {children}
          </main>
          <GlobalFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
