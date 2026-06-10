"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, CircleAlert } from "lucide-react";
import clsx from "clsx";
import { submitContactForm, type ContactFormState } from "@/app/(site)/contact/actions";

const initialState: ContactFormState = { status: "idle", message: "" };

const fieldClasses =
  "w-full rounded-xl border border-bark/15 bg-paper px-4 py-3 text-sm text-bark placeholder:text-bark-light/50 focus:border-sage-dark focus:ring-2 focus:ring-sage-dark/20 focus:outline-none";

const labelClasses = "mb-2 block text-sm font-semibold text-bark";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold tracking-wide text-bark uppercase shadow-sm shadow-bark/10 transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Sending..." : "Send Message"}
    </button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={fieldClasses}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={fieldClasses}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone <span className="text-bark-light/60 normal-case">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={fieldClasses}
            placeholder="04xx xxx xxx"
          />
        </div>
        <div>
          <label htmlFor="enquiryType" className={labelClasses}>
            Enquiry Type
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            className={fieldClasses}
            defaultValue="General Enquiry"
          >
            <option>General Enquiry</option>
            <option>Joining the Network</option>
            <option>Buying Cattle or Genetics</option>
            <option>Media / Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={fieldClasses}
          placeholder="Tell us about your property, herd or what you're after..."
        />
      </div>

      <SubmitButton />

      {state.status !== "idle" && (
        <p
          role="status"
          className={clsx(
            "flex items-start gap-2 rounded-xl border px-4 py-3 text-sm",
            state.status === "success"
              ? "border-sage-dark/30 bg-sage-light/30 text-sage-dark"
              : "border-timber/30 bg-timber-light/20 text-timber"
          )}
        >
          {state.status === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
          ) : (
            <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
          )}
          {state.message}
        </p>
      )}
    </form>
  );
}
