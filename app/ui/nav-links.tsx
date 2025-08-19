'use client';

import { usePathname } from "next/navigation";
import Link from "next/link";

import React from 'react'

export default function NavLinks() {
    
    const pathName = usePathname();

  return (
    <nav>
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
    </nav>
  )
}
