"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Header from "../common/Header";

const faqs = [
  { q: "How do I find an NDIS service provider?", a: "Enter your suburb or postcode, pick a support service and browse verified providers near you." },
  { q: "How are providers verified?", a: "We check each provider's ABN and show their NDIS registration and Worker Screening status on their profile." },
  { q: "How does the booking process work?", a: "Choose a provider, confirm your booking, and sign the service agreement electronically." },
  { q: "Can I compare different providers?", a: "Yes. Compare services, availability and transparent pricing side by side." },
  { q: "What are the NDIS funding management options?", a: "Self-managed, plan-managed or NDIA-managed. Each has a different payment process." },
  { q: "How does the payment process work?", a: "Invoices and payments are handled through the platform, based on your funding type." },
  { q: "Can I cancel or change a booking?", a: "Yes. Cancellation terms are shown before you confirm, so you know what applies." },
  { q: "How can I become a service provider?", a: "Choose Become a Provider, register your business, and verify your ABN and credentials." },
];

export default function HelpSupport() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="cl-section bg-white">
      <div className="cl-container">
        <Header badge="FAQ" title="Frequently Asked Questions" />
        <div className="mx-auto mt-10 max-w-2xl space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-xl border border-[var(--cl-line)] bg-[#f6faf7]">
              <button
                className="flex w-full items-center justify-between px-5 py-3.5 text-left text-xs font-semibold text-[var(--cl-dark)]"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {f.q}
                <ChevronDown size={14} className={`transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <p className="px-5 pb-4 text-xs leading-relaxed text-[var(--cl-muted)]">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}