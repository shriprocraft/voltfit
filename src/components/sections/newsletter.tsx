"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Reveal } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { links } from "@/config/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * FRONTEND PLACEHOLDER: no email service is configured, so nothing is sent or stored.
 * When one is added, post `email` to it inside onSubmit, add a pending state to the button,
 * and replace the preview notice with real success / error toasts.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [invalid, setInvalid] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL.test(value)) {
      setInvalid(true);
      input.current?.focus();
      toast.error(value ? "That email looks incomplete. Use a format like name@example.com." : "Enter your email address to subscribe.", { id: "newsletter" });
      return;
    }
    setInvalid(false);
    toast.info("Sign-ups aren't live yet, so your email was not saved or sent.", {
      id: "newsletter",
      duration: 8000,
      action: { label: "WhatsApp us", onClick: () => window.open(links.whatsapp, "_blank", "noopener,noreferrer") },
    });
  };

  return (
    <section aria-labelledby="newsletter-title" className="section-y">
      <Reveal className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-5 py-12 text-center text-background sm:px-12 sm:py-16">
          <div aria-hidden className="absolute -top-10 -left-10 size-40 rotate-12 rounded-3xl border-[14px] border-background/5" />
          <div aria-hidden className="absolute -right-8 -bottom-16 size-52 -rotate-12 rounded-full border-[18px] border-background/5" />
          <h2 id="newsletter-title" className="relative font-display text-3xl font-black uppercase sm:text-4xl"><span className="block sm:inline">Stay strong.</span> <span className="block sm:inline">Stay inspired.</span></h2>
          <p className="relative mx-auto mt-3 max-w-md text-sm font-medium text-background/80">Get fitness inspiration, workout updates and news from Volt Fit.</p>
          <form noValidate onSubmit={onSubmit} className="relative mx-auto mt-8 flex max-w-lg flex-col gap-2 rounded-xl bg-white p-2 sm:flex-row">
            <label htmlFor="email" className="sr-only">Email address</label>
            <Input
              ref={input}
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setInvalid(false); }}
              aria-invalid={invalid}
              aria-describedby="newsletter-note"
              className="text-neutral-900 aria-invalid:ring-2 aria-invalid:ring-red-600"
            />
            <Button type="submit" variant="dark" size="lg" className="h-12">Subscribe</Button>
          </form>
          <p id="newsletter-note" className="relative mt-4 text-xs font-semibold text-background/75">Preview only: email sign-up is not connected yet and nothing is stored.</p>
        </div>
      </Reveal>
    </section>
  );
}
