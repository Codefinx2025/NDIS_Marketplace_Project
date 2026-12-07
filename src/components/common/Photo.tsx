export default function Photo({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`bg-gradient-to-br from-[#e3f0e5] via-[#c6dfcc] to-[#9fc5aa] ${className}`}
    />
  );
}
