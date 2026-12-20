import Link from "next/link";
import { areaList, generalMessage, phoneLink, whatsappLink } from "@/lib/contact";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/logo";

const company = [
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Our Work", "/work"],
  ["Our Process", "/process"],
  ["Technology", "/technology"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];

const legal = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms and Conditions", "/terms-and-conditions"],
  ["Cookie Policy", "/cookie-policy"],
  ["Sitemap", "/sitemap"],
];

const socialNames = { linkedin: "LinkedIn", instagram: "Instagram", github: "GitHub" } as const;

export function Footer() {
  const { contact, social } = siteConfig;
  const groups = siteConfig.navigation.flatMap((item) => item.children ?? []);
  const profiles = (Object.keys(socialNames) as Array<keyof typeof socialNames>).filter((key) => social[key]);

  return (
    <footer className="foot">
      <div className="container">
        <div className="foot-lead">
          <Logo />
          <p>{siteConfig.promise}</p>
        </div>

        <div className="foot-grid">
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>{company.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
          {groups.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2>{group.label}</h2>
              <ul>{group.links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
            </nav>
          ))}
          <address>
            <h2>Contact</h2>
            <ul>
              <li><a href={phoneLink}>{contact.phone}</a></li>
              <li><a href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              {contact.address && <li>{contact.address}</li>}
              {contact.hours && <li>{contact.hours}</li>}
              <li className="foot-areas">{areaList}</li>
              {profiles.map((key) => <li key={key}><a href={social[key]}>{socialNames[key]}</a></li>)}
            </ul>
          </address>
        </div>

        <div className="foot-base">
          <p>© 2026 {siteConfig.legalName}</p>
          <ul>{legal.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
