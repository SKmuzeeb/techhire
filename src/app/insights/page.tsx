import { PageHero } from "@/components/sections/page-hero";
import { ArticleList } from "@/components/sections/article-list";
import { ContactEnquiry } from "@/components/ui/contact-enquiry";
import "@/styles/inner.css";

export default function InsightsPage() {
  return (
    <>
      <PageHero scene="insights" eyebrow="Insights" title="Perspectives on Technology, Engineering and Digital Growth." copy="Plain writing about websites, search and AI, from the people who build them." breadcrumb={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      <section className="inn container"><ArticleList /></section>
      <div className="container page-contact-wrap"><ContactEnquiry eyebrow="Have a question?" title="Ask us. It may become the next article." /></div>
    </>
  );
}
