export default function Header({
  badge, title, subtitle, light = false, align = "center",
}: { badge: string; title: string; subtitle?: string; light?: boolean; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <span className="cl-badge">{badge}</span>
      <h2 className={`cl-h2 mt-4 ${light ? "text-white" : "text-[var(--cl-dark)]"}`}>{title}</h2>
      {subtitle && <p className={`mt-3 text-sm ${light ? "text-white/70" : "text-[var(--cl-muted)]"}`}>{subtitle}</p>}
    </div>
  );
}
