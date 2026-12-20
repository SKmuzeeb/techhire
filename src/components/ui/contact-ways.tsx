import { Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp";
import { siteConfig } from "@/config/site";
import { generalMessage, phoneLink, whatsappLink } from "@/lib/contact";

/** Phone, WhatsApp and email, large enough to tap. */
export function ContactWays() {
  const { phone, email } = siteConfig.contact;
  return (
    <ul className="ways">
      <li><a href={phoneLink}><Phone aria-hidden="true" size={22} /><span><b>Call</b>{phone}</span></a></li>
      <li><a href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={22} /><span><b>WhatsApp</b>{phone}</span></a></li>
      <li><a href={`mailto:${email}`}><Mail aria-hidden="true" size={22} /><span><b>Email</b>{email}</span></a></li>
    </ul>
  );
}
