import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { siteConfig } from "@/config/site";

type BreadcrumbProps = {
  items: Array<{ label: string; href?: string }>;
};

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            ...(item.href && { item: `${siteConfig.url}${item.href}` }),
          })),
        }}
      />
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
            {index < items.length - 1 && (
              <ChevronRight aria-hidden="true" size={14} />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
