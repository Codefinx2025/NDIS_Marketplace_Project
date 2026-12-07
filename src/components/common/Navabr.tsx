"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import Button from "./Button";

const links = [
  { label: "Home", href: "/" },
  { label: "Find Support", href: "#services" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how" },
  { label: "For Providers", href: "#providers-cta" },
  { label: "About Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--cl-line)] bg-white/95 backdrop-blur">
      <nav className="cl-container flex h-14 items-center justify-between" aria-label="Main">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-[var(--cl-dark)]">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--cl-dark)] text-[var(--cl-lime)]">
            <Heart size={14} fill="currentColor" />
          </span>
          CareLink
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 text-xs font-medium text-[var(--cl-muted)] lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="hover:text-[var(--cl-dark)]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/auth/login" className="text-xs font-semibold text-[var(--cl-dark)]">
            Log in
          </Link>
          <Button href="/auth/signup" className="!px-4 !py-2 text-xs">
            Sign up
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-[var(--cl-line)] bg-white lg:hidden">
          <ul className="cl-container flex flex-col gap-4 py-4 text-sm">
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="flex gap-3">
              <Button href="/auth/login" variant="outline">Log in</Button>
              <Button href="/auth/signup">Sign up</Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}