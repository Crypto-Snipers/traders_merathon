import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const satoshi = localFont({
  src: "../public/Satoshi_Complete/Fonts/WEB/fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Traders Marathon",
  description: "India's Largest Crypto Trading Community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${satoshi.variable} scroll-smooth`} suppressHydrationWarning>
      <body
        className={`${roboto.className} bg-[#0b0e0d] text-white antialiased selection:bg-[#c6fb3d] selection:text-[#151517]`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
