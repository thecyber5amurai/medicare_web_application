import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
import NavigationBar from "./components/landing/Navigation";
import "./globals.css";
import Footer from "./components/landing/Footer";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Home - MediCare",
    template: "%s - MediCare",
  },
  description: "Bringing well-equipped and modern medical benefits to user's doorstep",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <NavigationBar />
        <Toaster position="top-right" richColors />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
