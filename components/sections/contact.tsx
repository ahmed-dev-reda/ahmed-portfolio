"use client";

import { Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { contact } from "./content";
import { Reveal } from "./reveal";

type FormStatus = { success: boolean; message: string | null };

const initialStatus: FormStatus = { success: false, message: null };
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

const fieldClass =
  "w-full rounded-md border border-light-outline-variant bg-light-surface px-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0";

export function Contact({ accessKey }: { accessKey?: string }) {
  const [status, setStatus] = useState<FormStatus>(initialStatus);
  const [isPending, setIsPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // clear the fields once the message went through
  useEffect(() => {
    if (status.success) formRef.current?.reset();
  }, [status.success]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const key = accessKey?.trim();

    if (!key) {
      setStatus({
        success: false,
        message:
          "نموذج التواصل غير مفعّل حاليًا. أضف WEB3FORMS_ACCESS_KEY إلى .env.local.",
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({ success: false, message: "يرجى ملء جميع الحقول المطلوبة." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        success: false,
        message: "يرجى إدخال بريد إلكتروني صحيح.",
      });
      return;
    }

    // Web3Forms honeypot: real visitors never see or check this.
    if (formData.get("botcheck")) {
      setStatus({
        success: false,
        message: "تعذر إرسال الرسالة، حاول مرة أخرى.",
      });
      return;
    }

    setIsPending(true);
    setStatus(initialStatus);

    const payload: Record<string, string> = {
      access_key: key,
      name,
      email,
      subject: `رسالة جديدة من ${name} — Portfolio`,
      message: `${message}\n\n— أُرسلت من نموذج التواصل في الموقع بواسطة ${name} (${email})`,
      from_name: "Ahmed Reda Portfolio",
      replyto: email,
    };

    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (res.ok && json?.success) {
        setStatus({ success: true, message: null });
      } else {
        setStatus({
          success: false,
          message: json?.message ?? "تعذر إرسال الرسالة، حاول مرة أخرى لاحقًا.",
        });
      }
    } catch {
      setStatus({
        success: false,
        message: "حدث خطأ غير متوقع، حاول مرة أخرى لاحقًا.",
      });
    } finally {
      setIsPending(false);
    }
  }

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
            onSubmit={handleSubmit}
            className="flex flex-col gap-md rounded-xl bg-light-surface p-lg text-light-on-surface"
          >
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
              {status.success && (
                <span className="font-body text-body-sm text-upwork-green">
                  {contact.success}
                </span>
              )}
              {!status.success && status.message && (
                <span dir="auto" className="font-body text-body-sm text-red-600">
                  {status.message}
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </Reveal>
    </section>
  );
}
