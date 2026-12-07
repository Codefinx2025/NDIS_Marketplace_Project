import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "lime" | "outline" | "glass";

type Props = {
  variant?: Variant;
  href?: string;
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variants: Record<Variant, string> = {
  primary: "bg-[var(--cl-green)] text-white hover:bg-[var(--cl-dark)]",
  lime: "bg-[var(--cl-lime)] text-[var(--cl-dark)] hover:brightness-95",
  outline: "border border-[var(--cl-green)] text-[var(--cl-dark)] bg-white hover:bg-[var(--cl-mint)]",
  glass: "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20",
};

export default function Button({ variant = "primary", href, className = "", children, ...rest }: Props) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cl-lime)] ${variants[variant]} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
