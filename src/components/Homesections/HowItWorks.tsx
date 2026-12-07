import { Search, ArrowLeftRight, CalendarCheck, HandHeart } from "lucide-react";
import Header from "../common/Header";

const steps = [
  { icon: Search, title: "Find Providers", desc: "Search for available support providers based on your location and support requirements." },
  { icon: ArrowLeftRight, title: "Compare Services", desc: "Explore provider profiles, services, availability and transparent pricing." },
  { icon: CalendarCheck, title: "Book Your Support", desc: "Choose a suitable provider, confirm the booking and electronically sign the service agreement." },
  { icon: HandHeart, title: "Receive Support", desc: "Complete sessions with shift check-in and check-out, with invoices and payments managed through the platform." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="cl-section bg-white">
      <div className="cl-container">
        <Header badge="How it works" title="Getting the Right Support Is Simple" />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--cl-dark)] text-[var(--cl-lime)]">
                <s.icon size={22} />
                <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[var(--cl-lime)] text-[10px] font-bold text-[var(--cl-dark)]">{i + 1}</span>
              </div>
              <h3 className="mt-5 text-sm font-bold text-[var(--cl-dark)]">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[220px] text-xs leading-relaxed text-[var(--cl-muted)]">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}