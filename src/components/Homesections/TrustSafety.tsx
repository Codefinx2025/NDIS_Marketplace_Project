import { BadgeCheck, LockKeyhole, ShieldCheck } from "lucide-react";
import Header from "../common/Header";

const trustFeatures = [
  {
    icon: BadgeCheck,
    title: "Clear provider information",
    description: "Review each provider's profile and the registration or screening details they share.",
  },
  {
    icon: ShieldCheck,
    title: "Informed decisions",
    description: "Compare services, rates and terms so you can choose support that suits your needs.",
  },
  {
    icon: LockKeyhole,
    title: "Privacy matters",
    description: "Only share personal and plan information when it is needed to arrange your support.",
  },
];

export default function TrustSafety() {
  return (
    <section id="trust-safety" className="cl-section bg-[var(--cl-mint)]">
      <div className="cl-container">
        <Header
          badge="Trust & safety"
          title="Make Your Support Choice With Confidence"
          subtitle="We make important provider information easier to review, while you stay in control of your decisions."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {trustFeatures.map(({ icon: Icon, title, description }) => (
            <article key={title} className="cl-card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--cl-dark)] text-[var(--cl-lime)]">
                <Icon size={19} />
              </span>
              <h3 className="mt-4 text-sm font-bold text-[var(--cl-dark)]">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--cl-muted)]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
