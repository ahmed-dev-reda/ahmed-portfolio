"use client";

import { Send } from "lucide-react";
import { useActionState, useEffect, useRef } from "react";

import { sendContactMessage, type ContactState } from "@/app/actions/contact";

import { contact } from "./content";
import { Reveal } from "./reveal";

const initialState: ContactState = { success: false, message: null };

const fieldClass =
  "w-full rounded-md border border-light-outline-variant bg-light-surface px-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0";

export function Contact() {
  const [state, formAction, isPending] = useActionState(
    sendContactMessage,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  // clear the fields once the message went through
  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-lg py-section-lg">
      <Reveal
        as="div"
        delay={0.05}
        y={28}
        className="grid items-start gap-2xl rounded-2xl bg-light-inverse-surface p-xl text-light-inverse-on-surface lg:grid-cols-2 lg:p-2xl"
      >
        <div className="flex items-center h-full">
          <Reveal
            as="h2"
            delay={0.14}
            y={20}
            className="font-headline text-headline-lg text-light-inverse-on-surface text-balance"
          >
            {contact.title}
          </Reveal>
        </div>

        <Reveal className="min-w-0" delay={0.18} y={24}>
          <form
            ref={formRef}
            action={formAction}
            className="flex flex-col gap-md rounded-xl bg-light-surface p-lg text-light-on-surface"
          >
            {/* Web3Forms honeypot: real visitors never see or check this. */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <Reveal as="div" delay={0.24} y={14}>
              <label
                htmlFor="contact-name"
                className="mb-xs block font-label text-label-sm text-light-on-surface"
              >
                {contact.fields.name.label}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder={contact.fields.name.placeholder}
                className={fieldClass}
              />
            </Reveal>

            <Reveal as="div" delay={0.3} y={14}>
              <label
                htmlFor="contact-email"
                className="mb-xs block font-label text-label-sm text-light-on-surface"
              >
                {contact.fields.email.label}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                dir="ltr"
                placeholder={contact.fields.email.placeholder}
                className={`${fieldClass} text-left`}
              />
            </Reveal>

            <Reveal as="div" delay={0.36} y={14}>
              <label
                htmlFor="contact-message"
                className="mb-xs block font-label text-label-sm text-light-on-surface"
              >
                {contact.fields.message.label}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                placeholder={contact.fields.message.placeholder}
                className={fieldClass}
              />
            </Reveal>

            <Reveal
              as="button"
              type="submit"
              disabled={isPending}
              delay={0.44}
              y={14}
              scale={0.97}
              className="inline-flex items-center justify-center gap-xs rounded-full bg-light-primary px-lg py-3 font-label text-label-lg text-light-on-primary transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{isPending ? "جارٍ الإرسال..." : contact.submit}</span>
              <Send size={16} aria-hidden="true" />
            </Reveal>

            <p aria-live="polite">
              {state.success && (
                <span className="font-body text-body-sm text-upwork-green">
                  {contact.success}
                </span>
              )}
              {!state.success && state.message && (
                <span dir="auto" className="font-body text-body-sm text-red-600">
                  {state.message}
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </Reveal>
    </section>
  );
}
