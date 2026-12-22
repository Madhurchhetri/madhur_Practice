import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import GlobalNavbar from "@/components/layout/GlobalNavbar";


const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Rahul Gupta | Real Estate Consultant",
  description:
    "Discover exceptional real estate opportunities with Rahul Gupta. Your trusted partner for property investments and premium real estate solutions.",
  keywords: [
    "Rahul Gupta",
    "Real Estate Consultant",
    "Property Investment",
    "Luxury Real Estate",
  ],
  authors: [{ name: "Rahul Gupta" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        <GlobalNavbar/>
        {children}
      </body>
    </html>
  );
}