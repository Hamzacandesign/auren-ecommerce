import { useState } from "react";

import { Input } from "@/components/ui/input";

import { btn } from "./styles";

/** Sign-up form with a simulated submission: nothing is sent or stored. */
export function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <section aria-labelledby="newsletter-heading" className="border-t border-border">
      <div className="container-site grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6">
          <p className="eyebrow text-bronze-deep">Correspondence</p>
          <h2 id="newsletter-heading" className="display mt-5 text-4xl md:text-6xl">
            The AUREN newsletter
          </h2>
        </div>
        <div className="md:col-span-5 md:col-start-8 md:self-end">
          {done ? (
            <p role="status" className="border-l border-bronze pl-5 text-sm leading-relaxed">
              Sign-up preview complete. Your email was neither sent nor saved.
            </p>
          ) : (
            <form
              className="@container"
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
            >
              <label htmlFor="newsletter-email" className="eyebrow text-muted-foreground">
                Email address
              </label>
              <div className="mt-3 flex flex-col gap-3 @sm:flex-row @sm:gap-0">
                <Input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="off"
                  aria-describedby="newsletter-form-note"
                  placeholder="name@example.com"
                  className="h-12 rounded-none border-foreground bg-transparent px-4 text-base shadow-none focus-visible:ring-0 @sm:flex-1 @sm:border-r-0"
                />
                <button type="submit" className={`${btn.primary} shrink-0`}>
                  Preview sign-up
                </button>
              </div>
              <p id="newsletter-form-note" className="mt-3 text-xs text-muted-foreground">
                Sign-up is simulated. Please use a sample email address.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
