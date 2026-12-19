"use client";

import { FormEvent, useState } from "react";
import { services } from "@/data/services";

export function QuoteForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    requirements: "",
    budget: "",
    timeline: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const continueStep = () => {
    if (step === 1 && (!form.name.trim() || !form.email.trim())) {
      document.querySelector<HTMLFormElement>(".quote-form")?.requestSubmit();
      return;
    }
    if (step === 3 && !form.requirements.trim()) {
      document.querySelector<HTMLFormElement>(".quote-form")?.requestSubmit();
      return;
    }
    setStep((current) => current + 1);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="quote-success" role="status">
        <span>Request received</span>
        <h2>Thank you, {form.name || "there"}.</h2>
        <p>Your project brief is ready for review. A working submission endpoint can be connected when your API or email provider is available.</p>
        <button type="button" className="button button-primary" onClick={() => { setSubmitted(false); setStep(1); }}>
          Create another request
        </button>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="quote-progress" aria-label={`Step ${step} of 6`}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <span className={item <= step ? "active" : ""} key={item}>{item}</span>
        ))}
      </div>

      {step === 1 && (
        <fieldset>
          <legend>Contact details</legend>
          <div className="form-grid">
            <label>Full name *<input required value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
            <label>Business email *<input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
            <label>Company name<input value={form.company} onChange={(event) => update("company", event.target.value)} /></label>
            <label>Phone number<input type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} /></label>
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend>Select a service</legend>
          <div className="service-options">
            {services.map((service) => (
              <label key={service.slug}>
                <input type="radio" name="service" value={service.title} checked={form.service === service.title} onChange={(event) => update("service", event.target.value)} />
                <span><b>{service.title}</b><small>{service.description}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset>
          <legend>Describe the project</legend>
          <label>Requirements *<textarea required rows={8} value={form.requirements} onChange={(event) => update("requirements", event.target.value)} placeholder="What should the solution do, who is it for, and what outcome matters most?" /></label>
        </fieldset>
      )}

      {step === 4 && (
        <fieldset>
          <legend>Budget range</legend>
          <div className="choice-grid">
            {["Still deciding", "Under $2,000", "$2,000 - $5,000", "$5,000 - $15,000", "$15,000+"].map((option) => (
              <label key={option}><input type="radio" name="budget" value={option} checked={form.budget === option} onChange={(event) => update("budget", event.target.value)} /><span>{option}</span></label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 5 && (
        <fieldset>
          <legend>Expected timeline</legend>
          <div className="choice-grid">
            {["No fixed date", "Within 1 month", "1 - 3 months", "3 - 6 months", "More than 6 months"].map((option) => (
              <label key={option}><input type="radio" name="timeline" value={option} checked={form.timeline === option} onChange={(event) => update("timeline", event.target.value)} /><span>{option}</span></label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 6 && (
        <fieldset>
          <legend>Review and submit</legend>
          <dl className="quote-review">
            <div><dt>Name</dt><dd>{form.name}</dd></div>
            <div><dt>Email</dt><dd>{form.email}</dd></div>
            <div><dt>Company</dt><dd>{form.company || "Not provided"}</dd></div>
            <div><dt>Service</dt><dd>{form.service || "Not selected"}</dd></div>
            <div><dt>Budget</dt><dd>{form.budget || "Still deciding"}</dd></div>
            <div><dt>Timeline</dt><dd>{form.timeline || "No fixed date"}</dd></div>
          </dl>
        </fieldset>
      )}

      <div className="quote-actions">
        {step > 1 && <button type="button" className="button button-secondary" onClick={() => setStep((current) => current - 1)}>Back</button>}
        {step < 6 ? (
          <button type="button" className="button button-primary" onClick={continueStep}>Continue</button>
        ) : (
          <button type="submit" className="button button-primary">Submit project brief</button>
        )}
      </div>
    </form>
  );
}
