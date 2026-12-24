"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { studio } from "@/data/studio";
import { Mark, WordmarkFootnote } from "./BrandMark";

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type SubmitState = "idle" | "submitting" | "sent" | "error";

export function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);

  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => firstInputRef.current?.focus(), 40);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorText("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorText(data.error ?? "something went wrong. try emailing directly.");
        return;
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorText("network error. you can reach us directly via email.");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='contact-drawer-title'
      className='fixed inset-0 z-50 flex justify-end'>
      <div
        onClick={onClose}
        aria-hidden='true'
        className='fixed inset-0 bg-ink/60 backdrop-blur-xs transition-opacity'
      />

      <div className='relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-line bg-canvas p-6 shadow-2xl sm:p-8'>
        <div className='overflow-y-auto'>
          <div className='flex items-center justify-between'>
            <WordmarkFootnote className='text-lg' />
            <button
              type='button'
              onClick={onClose}
              aria-label='close contact drawer'
              className='inline-flex h-8 items-center rounded-full border border-line px-3 font-mono text-xs text-fg-muted transition-colors hover:border-line-strong hover:text-fg cursor-pointer'>
              esc
            </button>
          </div>

          <div className='mt-8'>
            <p className='font-mono text-xs text-coral'>04 / say hello</p>
            <h2
              id='contact-drawer-title'
              className='mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-fg lowercase'>
              start a conversation.
            </h2>
            <p className='mt-2 text-sm leading-relaxed text-fg-secondary'>
              tell us what you&apos;re building, your timeline, and where we can
              help. we reply within one business day.
            </p>
          </div>

          <div className='mt-6 flex items-center justify-between rounded-xl border border-line bg-elevated px-4 py-3'>
            <div className='min-w-0'>
              <p className='font-mono text-[11px] text-fg-muted'>direct email</p>
              <a
                href={`mailto:${studio.email}`}
                className='mt-0.5 block truncate font-mono text-sm text-fg transition-colors hover:text-coral'>
                {studio.email}
              </a>
            </div>
            <div className='ml-3 flex shrink-0 items-center gap-2'>
              <button
                type='button'
                onClick={copyEmail}
                className='rounded-full border border-line px-3 py-1 font-mono text-xs text-fg-secondary transition-colors hover:border-line-strong hover:text-fg cursor-pointer'>
                {copied ? "copied" : "copy"}
              </button>
              <a
                href={`mailto:${studio.email}?subject=project%20inquiry%20%E2%80%94%20eim%20studio`}
                className='rounded-full bg-pill px-3 py-1 font-mono text-xs text-pill-text transition-opacity hover:opacity-85'>
                mail ↗
              </a>
            </div>
          </div>

          {status === "sent" ? (
            <div className='mt-6 rounded-xl border border-line bg-elevated p-5'>
              <div className='flex items-center gap-2 text-coral'>
                <Mark size={14} />
                <span className='font-mono text-xs'>note received</span>
              </div>
              <p className='mt-2 text-sm leading-relaxed text-fg'>
                thanks for reaching out. we&apos;ll read your note and get back to
                you soon.
              </p>
              <button
                type='button'
                onClick={() => setStatus("idle")}
                className='mt-4 font-mono text-xs text-fg-muted underline underline-offset-4 hover:text-fg cursor-pointer'>
                send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='mt-6 space-y-4'>
              {/* honeypot */}
              <input
                type='text'
                name='website'
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete='off'
                aria-hidden='true'
                className='hidden'
              />

              <div>
                <label
                  htmlFor='contact-name'
                  className='block font-mono text-xs text-fg-muted'>
                  name
                </label>
                <input
                  ref={firstInputRef}
                  id='contact-name'
                  name='name'
                  type='text'
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder='alex rivera'
                  className='mt-1.5 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/60 focus:border-coral focus:outline-none'
                />
              </div>

              <div>
                <label
                  htmlFor='contact-email'
                  className='block font-mono text-xs text-fg-muted'>
                  email
                </label>
                <input
                  id='contact-email'
                  name='email'
                  type='email'
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='alex@company.com'
                  className='mt-1.5 w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/60 focus:border-coral focus:outline-none'
                />
              </div>

              <div>
                <label
                  htmlFor='contact-message'
                  className='block font-mono text-xs text-fg-muted'>
                  what are we building?
                </label>
                <textarea
                  id='contact-message'
                  name='message'
                  required
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder='a short brief, timeline, or link to what exists today...'
                  className='mt-1.5 w-full resize-none rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/60 focus:border-coral focus:outline-none'
                />
              </div>

              {status === "error" && (
                <p role='alert' className='font-mono text-xs text-coral'>
                  {errorText}
                </p>
              )}

              <button
                type='submit'
                disabled={status === "submitting"}
                className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-pill px-5 py-2.5 font-mono text-xs font-medium text-pill-text transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer'>
                {status === "submitting" ? "sending..." : "send note"}
              </button>
            </form>
          )}
        </div>

        <div className='mt-6 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] text-fg-muted'>
          <span>
            {studio.location} · {studio.founded}
          </span>
          <a
            href={studio.github}
            target='_blank'
            rel='noreferrer'
            className='transition-colors hover:text-coral'>
            github ↗
          </a>
        </div>
      </div>
    </div>
  );
}
