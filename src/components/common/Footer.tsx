"use client";

import Link from "next/link";
import { Heart, Phone, Mail, MapPin } from "lucide-react";
import Button from "./Button";

const columns = [
  { title: "Company", items: ["About Us", "Our Platform", "Contact Us"] },
  { title: "For Participants", items: ["Find Support", "Explore Services", "How It Works", "FAQ"] },
  { title: "For Providers", items: ["Become a Provider", "Provider Registration", "Provider Resources"] },
  { title: "Legal", items: ["Privacy Policy", "Terms & Conditions", "Accessibility Statement"] },
];

const socialLinks = ["f", "ig", "in", "x"];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--cl-dark)] text-white">
      <div className="cl-container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <p className="flex items-center gap-2 text-lg font-bold">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--cl-lime)] text-[var(--cl-dark)]">
                <Heart size={14} fill="currentColor" />
              </span>
              CareLink
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/70">
              Helping NDIS participants across Australia find trusted support, compare services with confidence and book securely.
            </p>
            <ul className="mt-5 space-y-2 text-xs text-white/80">
              <li className="flex items-center gap-2"><Phone size={14} /> 1300 000 000 (placeholder)</li>
              <li className="flex items-center gap-2"><Mail size={14} /> hello@example.com.au</li>
              <li className="flex items-center gap-2"><MapPin size={14} /> Sydney, NSW, Australia</li>
            </ul>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-xs font-bold text-[var(--cl-lime)]">{c.title}</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/75">
                {c.items.map((i) => (
                  <li key={i}><Link href="#" className="hover:text-white">{i}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl bg-white/5 p-5 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold">Stay in the loop</p>
            <p className="text-xs text-white/70">Updates on new providers, features and NDIS news.</p>
          </div>
          <form className="flex w-full gap-2 md:w-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@example.com"
              aria-label="Email address"
              className="w-full rounded-full bg-white px-4 py-2 text-xs text-[var(--cl-ink)] md:w-60"
            />
            <Button variant="lime" type="submit">Subscribe</Button>
          </form>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6 text-[11px] text-white/60">
          <p>© 2026 CareLink Marketplace. All rights reserved. Not affiliated with the NDIA.</p>
          <div className="flex gap-3">
            {socialLinks.map((label) => (
              <a key={label} href="#" aria-label="Social link" className="grid h-7 w-7 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <span className="text-[10px] font-bold">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
