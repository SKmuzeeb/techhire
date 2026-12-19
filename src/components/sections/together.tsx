import { Blocks, Check, Headset, ListChecks, MessageCircle, PenTool, type LucideIcon } from "lucide-react";
import "@/styles/together.css";

const steps: Array<[title: string, copy: string, icon: LucideIcon, motion: string]> = [
  ["Understand", "We listen first and ask about what is missing.", MessageCircle, "talk"],
  ["Define", "Scope, priorities and one price, in writing.", ListChecks, "list"],
  ["Design", "You see the screens before they are built.", PenTool, "draw"],
  ["Build", "Working pieces, in stages you can open.", Blocks, "stack"],
  ["Validate", "Tested on real devices, by a person.", Check, "test"],
  ["Support", "The same people stay after launch.", Headset, "care"],
];

/** How we work with a client, as six tiles. Each one floats in its own way. */
export function Together() {
  return (
    <section className="inn container together">
      <h2>Direct communication. Visible progress.</h2>
      <ol>
        {steps.map(([title, copy, Icon, motion]) => (
          <li key={title} data-motion={motion}>
            <div className="float" aria-hidden="true"><i /><i /><b><Icon size={46} strokeWidth={1.9} /></b></div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
