import { Banknote, ClipboardCheck, WalletCards } from "lucide-react";
import Header from "../common/Header";

const fundingOptions = [
  {
    icon: WalletCards,
    title: "Self-managed",
    description: "You manage payments to providers and claim eligible expenses from your plan.",
  },
  {
    icon: ClipboardCheck,
    title: "Plan-managed",
    description: "Your plan manager processes invoices for supports included in your plan.",
  },
  {
    icon: Banknote,
    title: "NDIA-managed",
    description: "Registered providers claim payment directly from the NDIA for approved supports.",
  },
];

export default function Funding() {
  return (
    <section id="funding" className="cl-section bg-white">
      <div className="cl-container">
        <Header
          badge="Using your plan"
          title="Support That Works With Your Funding"
          subtitle="Your plan management type affects how providers can be paid. Check the details that apply to you."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {fundingOptions.map(({ icon: Icon, title, description }) => (
            <article key={title} className="cl-card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--cl-mint)] text-[var(--cl-green)]">
                <Icon size={19} />
              </span>
              <h3 className="mt-4 text-sm font-bold text-[var(--cl-dark)]">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--cl-muted)]">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-[var(--cl-muted)]">
          Confirm funding, provider registration and support eligibility with your plan manager or the NDIA.
        </p>
      </div>
    </section>
  );
}
