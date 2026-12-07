import { MapPin, Star, BadgeCheck, ShieldCheck, FileCheck2, Info } from "lucide-react";
import Button from "../common/Button";

const providers = [
  { initials: "HC", name: "Harbourside Care Co.", location: "Parramatta, NSW 2150", rating: "4.9", reviews: 112, tags: ["Supported Independent Living", "Personal Care", "Community Participation"] },
  { initials: "WS", name: "Wattle Community Supports", location: "Fitzroy, VIC 3065", rating: "4.7", reviews: 64, tags: ["Community Participation", "Social & Recreational Activities", "Transport Assistance"] },
  { initials: "CL", name: "Coastline Living", location: "Southport, QLD 4215", rating: "4.8", reviews: 87, tags: ["Supported Independent Living", "Assistance with Daily Living"] },
];

export default function Providers() {
  return (
    <section className="cl-section border-y border-[var(--cl-line)] bg-[var(--cl-mint)]">
      <div className="cl-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="cl-badge">Providers</span>
            <h2 className="cl-h2 mt-4 max-w-md text-[var(--cl-dark)]">Connect with Trusted, Verified Providers</h2>
            <p className="mt-3 text-sm text-[var(--cl-muted)]">Explore qualified providers and make informed decisions with confidence.</p>
          </div>
          <Button href="#" className="!bg-[var(--cl-dark)]">Browse all providers</Button>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {providers.map((p) => (
            <article key={p.name} className="cl-card p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--cl-dark)] text-sm font-bold text-white">{p.initials}</span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--cl-dark)]">{p.name}</h3>
                  <p className="flex items-center gap-1 text-[11px] text-[var(--cl-muted)]"><MapPin size={11} /> {p.location}</p>
                  <p className="flex items-center gap-1 text-[11px] font-semibold"><Star size={11} className="fill-amber-400 text-amber-400" /> {p.rating} <span className="font-normal text-[var(--cl-muted)]">({p.reviews} reviews)</span></p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-md bg-[var(--cl-mint)] px-2 py-1 text-[10px] text-[var(--cl-green)]">{t}</span>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] font-medium text-[var(--cl-dark)]">
                <span className="flex items-center gap-1 rounded-md bg-[var(--cl-mint)] px-2 py-1.5"><BadgeCheck size={12} /> ABN verified</span>
                <span className="flex items-center gap-1 rounded-md bg-[var(--cl-mint)] px-2 py-1.5"><FileCheck2 size={12} /> NDIS registered</span>
                <span className="col-span-2 flex items-center gap-1 rounded-md bg-[var(--cl-mint)] px-2 py-1.5"><ShieldCheck size={12} /> Worker Screening checked</span>
              </div>
              <Button variant="outline" href="#" className="mt-5 w-full">View Profile</Button>
            </article>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-[11px] text-[var(--cl-muted)]">
          <Info size={13} /> Sample ratings shown for illustration. Badges show each provider's own verification status — not every provider is NDIS registered.
        </p>
      </div>
    </section>
  );
}