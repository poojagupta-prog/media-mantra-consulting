"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowUpRight, CalendarClock, Check, LoaderCircle, X } from "lucide-react";
import { ContactModalContext } from "@/hooks/use-contact-modal";
import { useContactForm } from "@/hooks/use-contact-form";
import { services } from "./data";
import { ContactPhoneFields } from "./contact-phone-fields";
import { contactEmails } from "./contact-details";
import { BrandStar } from "@/components/ui/brand-star";

export function ContactModalProvider({
  children,
  endpoint = "/api/contact",
}: {
  children: ReactNode;
  endpoint?: string;
}) {
  const [modal, setModal] = useState<
    { mode: "contact"; sectorSlug?: string } | { mode: "schedule" } | null
  >(null);
  const open = useCallback((sectorSlug?: string) => setModal({ mode: "contact", sectorSlug }), []);
  const close = useCallback(() => setModal(null), []);

  return (
    <ContactModalContext.Provider value={{ isOpen: !!modal, open, close }}>
      {children}
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setModal({ mode: "schedule" })}
        className="fixed bottom-[max(2rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 flex items-center gap-2 rounded-full border border-white/50 bg-teal px-4 py-3 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#005e63] sm:left-8 sm:px-5 sm:py-4"
      >
        <CalendarClock size={20} aria-hidden="true" />
        Schedule a Call
      </button>
      {modal && (
        <ContactModal
          scheduling={modal.mode === "schedule"}
          sectorSlug={modal.mode === "contact" ? modal.sectorSlug : undefined}
          endpoint={endpoint}
          onClose={close}
        />
      )}
    </ContactModalContext.Provider>
  );
}

function localMinute(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

function ContactModal({
  scheduling,
  sectorSlug,
  endpoint,
  onClose,
}: {
  scheduling: boolean;
  sectorSlug?: string;
  endpoint: string;
  onClose: () => void;
}) {
  const [minimum] = useState(() => localMinute(new Date(Date.now() + 60_000)));
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const feedbackId = useId();
  const { submit, status, error, isSubmitting } = useContactForm(endpoint);

  useEffect(() => {
    if (status !== "success") return;

    const timeout = window.setTimeout(onClose, 2000);
    return () => window.clearTimeout(timeout);
  }, [status, onClose]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="contact-modal"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          onClose();
      }}
    >
      <div className="contact-modal-content">
        <button
          type="button"
          onClick={onClose}
          className="contact-modal-close"
          aria-label={scheduling ? "Close scheduling form" : "Close contact form"}
        >
          <X size={19} aria-hidden="true" />
        </button>
        <form
          aria-busy={isSubmitting}
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const details = {
              name: String(data.get("name") ?? "").trim(),
              email: String(data.get("email") ?? "").trim(),
              countryCode: String(data.get("countryCode") ?? "").trim(),
              phone: String(data.get("phone") ?? "").trim(),
              company: String(data.get("company") ?? "").trim(),
              service: String(data.get("service") ?? ""),
            };
            if (scheduling) {
              const value = String(data.get("scheduledAt"));
              const date = new Date(value);
              if (
                !Number.isFinite(date.getTime()) ||
                date <= new Date() ||
                localMinute(date) !== value
              ) {
                const input = event.currentTarget.elements.namedItem("scheduledAt");
                if (input instanceof HTMLInputElement) {
                  input.setCustomValidity("Choose a valid future date and time.");
                  input.reportValidity();
                }
                return;
              }
              void submit({
                ...details,
                kind: "schedule",
                scheduledAt: date.toISOString(),
                timeZone,
              });
            } else {
              void submit({
                ...details,
                sectorSlug,
                message: String(data.get("message") ?? "").trim(),
              });
            }
          }}
        >
          <div className="contact-modal-eyebrow">
            <BrandStar size={34} /> Start a conversation
          </div>
          <h2 id={titleId} className="contact-modal-title">
            {scheduling ? (
              <>Schedule a <em>Call</em></>
            ) : (
              <>Good things start<br />with <em>hello.</em></>
            )}
          </h2>
          <p id={descriptionId} className="contact-modal-description">
            {scheduling
              ? "Choose a time that works for you. Our team will confirm by email."
              : "Tell us a little about your brand. Let’s make your next chapter worth talking about."}
          </p>
          <fieldset
            disabled={isSubmitting || status === "success"}
            className="contact-modal-fields"
          >
            <legend className="sr-only">
              Your contact details and enquiry
            </legend>
            <label>
              Your name <span aria-hidden="true">*</span>
              <input
                name="name"
                autoComplete="name"
                placeholder="Alex Morgan"
                required
                maxLength={120}
              />
            </label>
            <label>
              {scheduling ? "Email" : "Work email"} <span aria-hidden="true">*</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="alex@company.com"
                required
                maxLength={254}
              />
            </label>
            <ContactPhoneFields />
            <label className="sm:col-span-2">
              Company <span className="contact-modal-optional">(optional)</span>
              <input
                name="company"
                autoComplete="organization"
                placeholder="Your brand or organisation"
                maxLength={150}
              />
            </label>
            <label className="sm:col-span-2">
              {scheduling ? "Service" : "What can we help with?"} <span aria-hidden="true">*</span>
              <select name="service" defaultValue="" required>
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option>Something else</option>
              </select>
            </label>
            {scheduling ? (
              <label className="sm:col-span-2">
                Preferred date and time ({timeZone}) <span aria-hidden="true">*</span>
                <input
                  name="scheduledAt"
                  type="datetime-local"
                  min={minimum}
                  onInput={(event) => event.currentTarget.setCustomValidity("")}
                  required
                />
              </label>
            ) : (
              <label className="sm:col-span-2">
                Your big idea <span aria-hidden="true">*</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Your goals, your challenges, or that spark of an idea…"
                  required
                  maxLength={5000}
                />
              </label>
            )}
          </fieldset>
          <p className="contact-modal-note">
            * Required fields. We’ll use these details to respond to your
            enquiry.
          </p>
          {error && (
            <p
              id={feedbackId}
              role="alert"
              className="contact-modal-feedback contact-modal-error"
            >
              {error} <a href={`mailto:${contactEmails[0]}`}>Email us</a>
            </p>
          )}
          {status === "success" && (
            <p id={feedbackId} role="status" className="contact-modal-feedback">
              {scheduling
                ? "Request sent. We’ll email you to confirm the call."
                : "Thank you — your enquiry has been sent. We look forward to connecting."}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting || status === "success"}
            aria-describedby={
              error || status === "success" ? feedbackId : undefined
            }
            className="contact-modal-submit"
          >
            {isSubmitting
              ? "Sending your enquiry…"
              : status === "success"
                ? "Enquiry sent"
                : scheduling ? "Request a call" : "Let’s make it happen"}
            <span aria-hidden="true">
              {isSubmitting ? (
                <LoaderCircle size={19} className="animate-spin" />
              ) : status === "success" ? (
                <Check size={19} />
              ) : (
                <ArrowUpRight size={20} />
              )}
            </span>
          </button>
        </form>
      </div>
    </dialog>
  );
}
