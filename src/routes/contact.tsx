import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { DemoNotice, PageIntro } from "@/components/site/empty-state";
import { btn, fieldInput } from "@/components/site/styles";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { pageHead, siteName } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "/contact",
      `Contact & FAQ — ${siteName}`,
      "Find answers about the AUREN catalogue, saved watches and checkout, or try the contact form preview.",
    ),
  component: Contact,
});

const faqs = [
  {
    q: "What is AUREN?",
    a: "AUREN is a fictional watch house. The watches, prices and specifications illustrate the collection.",
  },
  {
    q: "Where can I find watch specifications?",
    a: "Open a watch in the catalogue to see its design specifications, including case dimensions, movement and strap options.",
  },
  {
    q: "Can I place an order?",
    a: "You can try the simulated checkout from your bag. No payment is taken and nothing is shipped.",
  },
  {
    q: "Where are my bag and wishlist stored?",
    a: "Your bag and wishlist are saved in this browser. You can remove items individually or clear this site's data in your browser.",
  },
  {
    q: "What happens to the details in the checkout form?",
    a: "The checkout form starts with sample details. Any edits are discarded when you complete the preview.",
  },
  {
    q: "Does the contact form send a message?",
    a: "The form is simulated. Your message is neither sent nor saved.",
  },
] as const;

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageIntro eyebrow="AUREN" title="Contact & FAQ" />

      <div className="container-site grid gap-16 pb-24 md:pb-36 lg:grid-cols-12 lg:gap-10">
        <section aria-labelledby="faq-heading" className="lg:col-span-7">
          <h2 id="faq-heading" className="eyebrow text-bronze-deep">
            Frequently asked questions
          </h2>
          <Accordion type="single" collapsible className="mt-6 border-t border-border">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="gap-6 py-6 text-left hover:no-underline">
                  <span className="display text-2xl md:text-3xl">{f.q}</span>
                </AccordionTrigger>
                <AccordionContent className="max-w-xl pb-7 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section aria-labelledby="contact-heading" className="lg:col-span-4 lg:col-start-9">
          <h2 id="contact-heading" className="eyebrow text-bronze-deep">
            Contact form
          </h2>

          {sent ? (
            <div className="mt-8" role="status">
              <DemoNotice>
                Contact preview complete. Your message was neither sent nor saved.
              </DemoNotice>
              <button
                type="button"
                className={`${btn.outline} mt-6`}
                onClick={() => setSent(false)}
              >
                Write another
              </button>
            </div>
          ) : (
            <form
              className="mt-8 grid gap-5"
              aria-describedby="contact-form-note"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <p id="contact-form-note" className="text-xs text-muted-foreground">
                This form is simulated. Please use sample details.
              </p>
              <div>
                <Label htmlFor="contact-name" className="eyebrow text-muted-foreground">
                  Name
                </Label>
                <Input
                  id="contact-name"
                  required
                  maxLength={100}
                  autoComplete="off"
                  className={`${fieldInput} mt-2`}
                />
              </div>
              <div>
                <Label htmlFor="contact-email" className="eyebrow text-muted-foreground">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="off"
                  className={`${fieldInput} mt-2`}
                />
              </div>
              <div>
                <Label htmlFor="contact-message" className="eyebrow text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  required
                  maxLength={1000}
                  rows={5}
                  className="mt-2 rounded-none border-input bg-transparent px-4 py-3 text-base shadow-none focus-visible:border-foreground focus-visible:ring-0 md:text-sm"
                />
              </div>
              <button type="submit" className={btn.primary}>
                Submit sample message
              </button>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
