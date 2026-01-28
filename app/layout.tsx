import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"], 
  weight: "400",
  variable: "--font-serif" 
});

export const metadata: Metadata = {
  title: "15-Minute Chef | Fridge-to-Recipe AI",
  description: "Snap, Choose, Cook. Zero-retention AI cooking assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${instrumentSerif.variable} antialiased bg-white dark:bg-black text-black dark:text-white`}>
        {children}
      </body>
    </html>
  );
}