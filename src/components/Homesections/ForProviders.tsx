import { ArrowRight, CalendarDays, FileText, Users } from "lucide-react";
import Button from "../common/Button";

const providerBenefits = [
  { icon: Users, text: "Connect with participants looking for support" },
  { icon: CalendarDays, text: "Keep enquiries and bookings organised" },
  { icon: FileText, text: "Manage service details and invoices in one place" },
];

export default function ForProviders() {
  return (
    <section id="providers-cta" className="cl-section bg-[var(--cl-dark)]">
      <div className="cl-container grid items-center gap-10 md:grid-cols-2">
        <div>
          <span className="cl-badge">For providers</span>
          <h2 className="mt-4 max-w-lg text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Help More People Find the Support You Provide
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70">
            Create a clear provider profile, share your services and manage enquiries through CareLink.
          </p>
          <Button href="/auth/signup" variant="lime" className="mt-7">
            Join as a provider <ArrowRight size={15} />
          </Button>
        </div>
        <ul className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
          {providerBenefits.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm text-white/85">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--cl-lime)]/10 text-[var(--cl-lime)]">
                <Icon size={17} />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
