"use client";

import { MapPin, Search, ChevronDown, BadgeCheck } from "lucide-react";
import Button from "../common/Button";

export default function BannerSection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#0f3d2b] via-[#14553d] to-[#64874f]"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f3d2b]/95 via-[#0f3d2b]/75 to-[#0f3d2b]/30" />
      <div className="cl-container py-24 md:py-32">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cl-lime)] px-3 py-1 text-[10px] font-bold text-[var(--cl-dark)]">
          <BadgeCheck size={12} /> Verified providers across Australia
        </span>

        <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-5xl">
          Find the Right NDIS Support, All in One Place.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80">
          Discover trusted support providers, compare services and find the right care to suit your needs. Your journey to better support starts here.
        </p>

        <form className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl md:flex-row md:items-center md:rounded-full" onSubmit={(e) => e.preventDefault()}>
          <label className="flex flex-1 items-center gap-2 px-4 py-2">
            <MapPin size={16} className="text-[var(--cl-muted)]" />
            <input placeholder="Enter suburb or postcode" className="w-full text-xs outline-none" />
          </label>
          <div className="hidden h-6 w-px bg-[var(--cl-line)] md:block" />
          <label className="relative flex flex-1 items-center gap-2 px-4 py-2">
            <Search size={16} className="text-[var(--cl-muted)]" />
            <select className="w-full appearance-none bg-transparent text-xs text-[var(--cl-muted)] outline-none">
              <option>Select a support service</option>
              <option>Assistance with Daily Living</option>
              <option>Personal Care</option>
              <option>Community Participation</option>
              <option>Transport Assistance</option>
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-4" />
          </label>
          <Button type="submit" className="gap-1.5 !rounded-full"><Search size={14} /> Search</Button>
        </form>

        <div className="mt-6 flex gap-3">
          <Button variant="glass" href="#services">Find Support</Button>
          <Button variant="glass" href="#providers-cta">Become a Provider</Button>
        </div>
      </div>
    </section>
  );
}
