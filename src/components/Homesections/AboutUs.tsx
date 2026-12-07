import { Tag, FileSpreadsheet, LifeBuoy, Wallet, LayoutDashboard, Accessibility } from "lucide-react";
import SectionHeading from "../common/Header";

const features = [
  { icon: Tag, title: "Full Price Clarity", desc: "Understand costs before booking." },
  { icon: FileSpreadsheet, title: "Reliable Invoicing", desc: "Structured invoicing designed to support accurate submissions." },
  { icon: LifeBuoy, title: "Reliable Backup Support", desc: "Easier access to alternative support arrangements." },
  { icon: Wallet, title: "Fast and Fair Payouts", desc: "Transparent payment processes." },
  { icon: LayoutDashboard, title: "All-in-One Provider Workspace", desc: "Manage bookings, shifts, invoices and payouts in one place." },
  { icon: Accessibility, title: "Accessibility by Design", desc: "An inclusive, accessible and easy-to-use experience." },
];

export default function AboutUs() {
  return (
    <section id="why" className="cl-section bg-[var(--cl-dark)]">
      <div className="cl-container">
        <SectionHeading badge="Why CareLink" title="Everything You Need, All in One Place" light />
        <div className="mt-14 grid overflow-hidden rounded-2xl border border-white/10 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="border-b border-r border-white/10 p-7 last:border-b-0">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--cl-lime)]/40 text-[var(--cl-lime)]"><f.icon size={16} /></span>
              <h3 className="mt-4 text-sm font-bold text-white">{f.title}</h3>
              <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-white/65">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
