import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  arrow?: boolean;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={`button button-${variant} ${className}`}
    >
      <span>{children}</span>
      {arrow && <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2} />}
    </Link>
  );
}
