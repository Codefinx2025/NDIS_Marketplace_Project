import { BadgeDollarSign, ClipboardList, Eye } from "lucide-react";
import Header from "../common/Header";

const pricingPoints = [
  {
    icon: Eye,
    title: "Compare before you book",
    description: "Review provider rates and service details before making a decision.",
  },
  {
    icon: BadgeDollarSign,
    title: "Understand your costs",
    description: "Check how the quoted rate fits your plan and the support you need.",
  },
  {
    icon: ClipboardList,
    title: "Know what is included",
    description: "Discuss travel, cancellation terms and other charges with your provider.",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="cl-section bg-[var(--cl-mint)]">
      <div className="cl-container">
        <Header
          badge="Transparent pricing"
          title="Know the Cost Before Support Begins"
          subtitle="Compare provider rates and confirm the details that matter to you before booking."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pricingPoints.map(({ icon: Icon, title, description }) => (
            <article key={title} className="cl-card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--cl-dark)] text-[var(--cl-lime)]">
                <Icon size={19} />
              </span>
              <h3 className="mt-4 text-sm font-bold text-[var(--cl-dark)]">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--cl-muted)]">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-[var(--cl-muted)]">
          Rates and funding eligibility can vary. Confirm applicable NDIS pricing limits and plan requirements before booking.
        </p>
      </div>
    </section>
  );
}
