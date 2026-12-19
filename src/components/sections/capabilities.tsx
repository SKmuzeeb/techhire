import { Check, MousePointer2 } from "lucide-react";
import "@/styles/capabilities.css";

const Row = ({ children, done = true }: { children: React.ReactNode; done?: boolean }) => (
  <li data-done={done}><i>{done && <Check size={14} strokeWidth={3} />}</i>{children}</li>
);

const capabilities = [
  {
    title: "Product strategy",
    copy: "We agree what comes first, and what can wait.",
    tone: "white",
    art: (
      <div className="cap-plan">
        {[["Now", "Sign in", "Requests"], ["Next", "Reports"], ["Later", "Mobile app"]].map(([when, ...items]) => (
          <div key={when}><b>{when}</b>{items.map((item) => <span key={item}>{item}</span>)}</div>
        ))}
      </div>
    ),
  },
  {
    title: "Interface engineering",
    copy: "Screens that work on every size, by mouse, touch or keyboard.",
    tone: "sky",
    art: (
      <div className="cap-ui">
        <label>Work email</label>
        <span className="cap-field">name@company.com</span>
        <span className="cap-button">Continue<MousePointer2 size={26} fill="#fff" strokeWidth={1.5} /></span>
      </div>
    ),
  },
  {
    title: "Backend systems",
    copy: "The rules, data and connections behind the screen.",
    tone: "ink",
    art: (
      <div className="cap-code">
        <p><b>POST</b> /requests</p>
        <p>check access</p>
        <p>validate the form</p>
        <p>save to the database</p>
        <p><em>201</em> created</p>
      </div>
    ),
  },
  {
    title: "AI-assisted workflows",
    copy: "AI prepares the work. A person makes the decision.",
    tone: "ink",
    art: (
      <div className="cap-ai">
        <small>AI draft</small>
        <p>Thanks for your message. We can visit on Tuesday morning. Does that suit you?</p>
        <div><span>Edit</span><span>Approve</span></div>
      </div>
    ),
  },
  {
    title: "Cloud deployment",
    copy: "Every release follows the same checked steps.",
    tone: "white",
    art: (
      <ul className="cap-steps">
        <Row>Build</Row><Row>Test</Row><Row>Preview approved</Row><Row done={false}>Go live</Row>
      </ul>
    ),
  },
  {
    title: "Ongoing support",
    copy: "The people who built it stay to look after it.",
    tone: "sky",
    art: (
      <div className="cap-chat">
        <p>Can you change our opening hours?</p>
        <p>Done. Please take a look.</p>
      </div>
    ),
  },
];

/** What goes into each product, as six small drawn examples. Nothing here moves. */
export function Capabilities() {
  return (
    <section className="caps">
      <div className="container">
        <h2>What goes into every build.</h2>
        <div className="caps-grid">
          {capabilities.map(({ title, copy, tone, art }) => (
            <article key={title} data-tone={tone}>
              <div className="cap-art" aria-hidden="true">{art}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
