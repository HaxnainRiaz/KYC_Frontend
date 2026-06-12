import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { QueryProvider } from "@/components/shared/QueryProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap"
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap"
});

export const metadata = {
  title: "VerifyID AI - Enterprise Identity Verification",
  description: "Secure, compliant, AI-powered identity checks, OCR scans, and selfie liveness validations."
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
      style={{ colorScheme: "light" }}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A] font-sans antialiased dark:bg-[#030712] dark:text-[#F3F4F6]">
        <QueryProvider>
          <ThemeProvider>
            <div className="relative flex flex-col min-h-screen">
              {children}
            </div>
            <Toaster position="top-right" closeButton richColors />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
