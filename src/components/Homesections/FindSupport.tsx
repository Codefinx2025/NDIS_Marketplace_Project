import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Header from "../common/Header";
import Photo from "../common/Photo";

const services = [
  { title: "Assistance with Daily Living", desc: "Help with everyday tasks like meals, routines and independence at home." },
  { title: "Personal Care", desc: "Respectful support with showering, dressing, grooming and personal needs." },
  { title: "Domestic Assistance", desc: "Cleaning, laundry, meal prep and household tasks made easier." },
  { title: "Community Participation", desc: "Get involved in social, recreational and community activities." },
  { title: "Transport Assistance", desc: "Getting to appointments, work, shopping and community events." },
  { title: "Supported Independent Living", desc: "Support to live as independently as possible in your own home." },
  { title: "Social & Recreational Activities", desc: "Fun, social programs and group activities for connection." },
  { title: "Other Support Services", desc: "Therapy, support coordination and other specialised supports." },
];

export default function FindSupport() {
  return (
    <section id="services" className="cl-section bg-white">
      <div className="cl-container">
        <Header badge="Services" title="Explore Support Services" subtitle="Find the support that fits your lifestyle, goals and everyday needs." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.title} className="cl-card overflow-hidden shadow-sm transition hover:shadow-md">
              <Photo label={s.title} className="h-32 w-full" />
              <div className="p-4">
                <h3 className="text-sm font-bold text-[var(--cl-dark)]">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--cl-muted)]">{s.desc}</p>
                <Link href="#" className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--cl-green)]">
                  Explore Services <ArrowRight size={12} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}