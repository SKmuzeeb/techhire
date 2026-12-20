import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import { JsonLd } from "@/components/ui/json-ld";
import { articles } from "@/data/articles";
import { siteConfig } from "@/config/site";
import "@/styles/inner.css";

type Props = { params: Promise<{ slug: string }> };

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const readable = (date: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.seoTitle ?? article.title, description: article.excerpt } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          dateModified: article.updated,
          mainEntityOfPage: `${siteConfig.url}/insights/${article.slug}`,
          author: { "@id": `${siteConfig.url}/#organization` },
          publisher: { "@id": `${siteConfig.url}/#organization` },
        }}
      />
      <PageHero scene={article.slug} eyebrow={article.category} title={article.title} copy={article.excerpt} breadcrumb={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} primaryHref={`#${anchor(article.sections[0].heading)}`} primaryLabel="Start reading" />
      <article className="inn container read">
        <aside>
          <b>On this page</b>
          <nav aria-label="On this page">{article.sections.map(({ heading }) => <a href={`#${anchor(heading)}`} key={heading}>{heading}</a>)}</nav>
        </aside>
        <div className="read-text">
          <p>{readable(article.updated)}. {article.minutes} minute read.</p>
          <p className="read-intro">{article.intro}</p>
          {article.sections.map(({ heading, text }) => (
            <section id={anchor(heading)} key={heading}><h2>{heading}</h2>{text.map((line) => <p key={line}>{line}</p>)}</section>
          ))}
          {article.next && <ul className="read-next">{article.next.map(({ label, href }) => <li key={href}><Link href={href}>{label}<ArrowRight aria-hidden="true" size={20} /></Link></li>)}</ul>}
          {article.sources && (
            <section className="read-sources" id="sources">
              <h2>Sources</h2>
              <ul>{article.sources.map(({ name, href }) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{name}<span className="sr"> (opens in a new tab)</span><ArrowUpRight aria-hidden="true" size={17} /></a></li>)}</ul>
              <p>Checked on {readable(article.updated)}. Prices and rules of other companies can change.</p>
            </section>
          )}
        </div>
      </article>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Want help with this?" title="Show us your website. We will tell you where to begin." /></div>
    </>
  );
}
