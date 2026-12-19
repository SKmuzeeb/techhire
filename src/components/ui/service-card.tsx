import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ServiceCardProps = {
  index: string;
  title: string;
  description: string;
  href: string;
};

export function ServiceCard({
  index,
  title,
  description,
  href,
}: ServiceCardProps) {
  return (
    <Link href={href} className="service-card">
      <div className="service-card-top">
        <span>{index}</span>
        <ArrowUpRight aria-hidden="true" size={18} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </Link>
  );
}
