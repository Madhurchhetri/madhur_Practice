"use client";

import Navbar from "./Navbar";
import { usePathname } from "next/navigation";

export default function NavbarWrapper() {
    const pathname = usePathname();

  // Homepage has its own cinematic animated navbar
  if (pathname === "/") return null;
  return <Navbar />;
}