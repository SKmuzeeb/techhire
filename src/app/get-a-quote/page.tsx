import type { Metadata } from "next";
import { EnquiryForm } from "@/components/sections/enquiry-form";

export const metadata: Metadata = { title: "Get a Website or Software Quote", description: "Choose what you need, tell us a little about it, and get one fixed price in writing. Websites, repairs, web applications, SEO and support." };

export default function QuotePage() {
  return (
    <section className="quote-open">
      <div className="container">
        <h1>What can we build or fix for you?</h1>
        <p>Choose what you came for and send a few lines. We read it, ask what is missing and give you a fixed price in writing before any work starts.</p>
        <EnquiryForm full />
      </div>
    </section>
  );
}
