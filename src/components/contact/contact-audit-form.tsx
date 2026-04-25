"use client";

import { gsap } from "gsap";
import { motion } from "motion/react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

type FormState = {
  name: string;
  businessType: string;
  email: string;
  helpNeeded: string;
  problem: string;
  monthlyLeads: string;
  phone: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  businessType: "",
  email: "",
  helpNeeded: "",
  problem: "",
  monthlyLeads: "",
  phone: "",
};

const helpOptions = [
  "Website not converting",
  "Lead capture setup",
  "CRM and follow-up flow",
  "Automation support",
  "Full client acquisition system",
];

const whatsappNumber = "919096839022";
const calendlyUrl = "https://calendly.com/karannyx/30min";

const fieldBaseClass =
  "w-full rounded-xl border border-white/10 bg-[#0A0A0A] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-muted/65 focus:border-primary focus:shadow-[0_0_0_3px_rgb(59_130_246_/_18%),0_0_28px_rgb(59_130_246_/_14%)]";

const labelClass = "text-sm font-semibold text-white";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const formEase = [0.16, 1, 0.3, 1] as const;

function validateForm(values: FormState) {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Enter your name.";
  }

  if (!values.problem.trim()) {
    errors.problem = "Tell us what is not working right now.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Add your phone or WhatsApp number.";
  }

  return errors;
}

function cleanValue(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function withPeriod(value: string) {
  return /[.!?]$/.test(value) ? value : `${value}.`;
}

function lowerFirst(value: string) {
  return value ? `${value.charAt(0).toLowerCase()}${value.slice(1)}` : value;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function businessSentence(value: string) {
  const businessType = cleanValue(value);
  const startsWithArticle = /^(a|an|the|my|our)\s/i.test(businessType);
  const article = /^[aeiou]/i.test(businessType) ? "an" : "a";
  const phrase = startsWithArticle ? businessType : `${article} ${businessType}`;

  return withPeriod(`I run ${phrase}`);
}

function buildAuditMessage(values: FormState) {
  const name = cleanValue(values.name);
  const businessType = cleanValue(values.businessType);
  const helpNeeded = cleanValue(values.helpNeeded);
  const problem = cleanValue(values.problem);
  const monthlyLeads = cleanValue(values.monthlyLeads);
  const phone = cleanValue(values.phone);
  const email = cleanValue(values.email);
  const lines = [`Hi, my name is ${name}.`];

  if (businessType) {
    lines.push(businessSentence(businessType));
  }

  if (problem) {
    lines.push(withPeriod(`I am currently facing ${problem}`));
  }

  if (helpNeeded) {
    lines.push(withPeriod(`I need help with ${lowerFirst(helpNeeded)}`));
  }

  if (monthlyLeads) {
    lines.push(`We currently get around ${monthlyLeads} leads per month.`);
  }

  if (phone) {
    lines.push(`You can reach me at ${phone}.`);
  }

  if (email) {
    lines.push(`You can also email me at ${email}.`);
  }

  return lines.join(" ");
}

function normalizeFormData(values: FormState) {
  return {
    name: cleanValue(values.name),
    businessType: cleanValue(values.businessType),
    email: cleanValue(values.email),
    helpNeeded: cleanValue(values.helpNeeded),
    problem: cleanValue(values.problem),
    monthlyLeads: cleanValue(values.monthlyLeads),
    phone: cleanValue(values.phone),
  };
}

export function ContactAuditForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [hasCopied, setHasCopied] = useState(false);

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);
  const whatsappHref = useMemo(() => {
    if (!generatedMessage) {
      return "";
    }

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      generatedMessage,
    )}`;
  }, [generatedMessage]);

  useEffect(() => {
    const root = formRef.current;

    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(".contact-form-glow", {
        x: 72,
        opacity: 0.74,
        duration: 4.8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, root);

    return () => context.revert();
  }, []);

  function updateField(name: keyof FormState, value: string) {
    const nextValues = {
      ...values,
      [name]: value,
    };

    setValues(nextValues);

    if (errors[name]) {
      setErrors((current) => {
        const nextErrors = { ...current };
        delete nextErrors[name];
        return nextErrors;
      });
    }

    if (statusMessage) {
      setStatusMessage("");
    }

    if (generatedMessage) {
      setGeneratedMessage(buildAuditMessage(nextValues));
    }

    if (hasCopied) {
      setHasCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage("Fix the highlighted fields to continue.");
      return;
    }

    setIsSubmitting(true);
    setStatusMessage("");

    window.setTimeout(() => {
      const message = buildAuditMessage(values);
      const payload = {
        ...normalizeFormData(values),
        message,
      };

      console.log("Contact audit form submission", payload);

      setGeneratedMessage(message);
      setIsSubmitting(false);
      setHasCopied(false);
      setStatusMessage("Message preview is ready. Choose how you want to send it.");
    }, 850);
  }

  async function handleCopyMessage() {
    if (!generatedMessage) {
      return;
    }

    try {
      await navigator.clipboard.writeText(generatedMessage);
      setHasCopied(true);
      setStatusMessage("Message copied.");
    } catch {
      setHasCopied(false);
      setStatusMessage("Copy failed. Select the preview text and copy it manually.");
    }
  }

  function handleSendEmail() {
    if (!generatedMessage) {
      return;
    }

    const email = cleanValue(values.email);

    if (!email) {
      setErrors((current) => ({
        ...current,
        email: "Add your email before sending by email.",
      }));
      setStatusMessage("Add your email before sending by email.");
      emailInputRef.current?.focus();
      return;
    }

    if (!isValidEmail(email)) {
      setErrors((current) => ({
        ...current,
        email: "Enter a valid email address.",
      }));
      setStatusMessage("Enter a valid email address before sending by email.");
      emailInputRef.current?.focus();
      return;
    }

    const message = buildAuditMessage(values);
    setGeneratedMessage(message);
    window.location.href = `mailto:karannyx@gmail.com?subject=${encodeURIComponent(
      "System Audit Request",
    )}&body=${encodeURIComponent(message)}`;
  }

  return (
    <motion.form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={fadeUp}
      transition={{ duration: 0.7, ease: formEase }}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A] p-5 shadow-[0_24px_90px_rgb(0_0_0_/_32%),inset_0_1px_0_rgb(255_255_255_/_0.06)] sm:p-6"
    >
      <span className="contact-form-glow pointer-events-none absolute left-8 top-0 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgb(59_130_246_/_0.12),transparent_30%)]" />

      <div className="relative">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          System audit form
        </p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
          Tell us where the system is stuck.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
          Share the basics. We will use this to understand your current lead
          flow before the audit.
        </p>
      </div>

      <div className="relative mt-8 grid gap-5 sm:grid-cols-2">
        <FieldWrapper label="Name" error={errors.name}>
          <input
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your name"
            className={fieldBaseClass}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
        </FieldWrapper>

        <FieldWrapper label="Business Type">
          <input
            name="businessType"
            type="text"
            value={values.businessType}
            onChange={(event) =>
              updateField("businessType", event.target.value)
            }
            placeholder="Clinic, agency, local service..."
            className={fieldBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper label="Email" error={errors.email}>
          <input
            ref={emailInputRef}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="Optional, for email follow-up"
            className={fieldBaseClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </FieldWrapper>

        <FieldWrapper label="Help Needed">
          <select
            name="helpNeeded"
            value={values.helpNeeded}
            onChange={(event) => updateField("helpNeeded", event.target.value)}
            className={`${fieldBaseClass} appearance-none`}
          >
            <option value="">Choose what feels closest</option>
            {helpOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FieldWrapper>

        <FieldWrapper label="Monthly Leads">
          <input
            name="monthlyLeads"
            type="number"
            min="0"
            inputMode="numeric"
            value={values.monthlyLeads}
            onChange={(event) =>
              updateField("monthlyLeads", event.target.value)
            }
            placeholder="Optional, rough number"
            className={fieldBaseClass}
          />
        </FieldWrapper>

        <div className="sm:col-span-2">
          <FieldWrapper label="Problem" error={errors.problem}>
            <textarea
              name="problem"
              rows={5}
              value={values.problem}
              onChange={(event) => updateField("problem", event.target.value)}
              placeholder="Describe what's not working right now..."
              className={`${fieldBaseClass} min-h-36 resize-y`}
              aria-invalid={Boolean(errors.problem)}
              aria-describedby={
                errors.problem ? "problem-error" : undefined
              }
            />
          </FieldWrapper>
        </div>

        <div className="sm:col-span-2">
          <FieldWrapper label="Phone/WhatsApp" error={errors.phone}>
            <input
              name="phone"
              type="text"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="Where should we contact you?"
              className={fieldBaseClass}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "phone-whatsapp-error" : undefined
              }
            />
          </FieldWrapper>
        </div>
      </div>

      <div className="relative mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-[0_0_32px_rgb(59_130_246_/_30%)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-background hover:shadow-[0_0_44px_rgb(59_130_246_/_42%)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Preparing audit request..." : "Get My System Audit"}
        </button>

        {statusMessage ? (
          <p
            className={
              hasErrors
                ? "text-sm font-medium text-red-300"
                : "text-sm font-medium text-primary"
            }
          >
            {statusMessage}
          </p>
        ) : null}
      </div>

      {generatedMessage ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: formEase }}
          className="relative mt-7 rounded-xl border border-primary/25 bg-primary/[0.055] p-4"
        >
          <p className="text-sm font-semibold text-white">Preview message</p>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted">
            {generatedMessage}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-[0_0_26px_rgb(59_130_246_/_26%)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-background"
            >
              Send on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleSendEmail}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:border-primary/45 hover:bg-primary/[0.1]"
            >
              Send by Email
            </button>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:border-primary/45 hover:bg-primary/[0.1]"
            >
              {hasCopied ? "Copied" : "Copy Message"}
            </button>
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:border-primary/45 hover:bg-primary/[0.1]"
            >
              Book Call
            </a>
          </div>
        </motion.div>
      ) : null}
    </motion.form>
  );
}

function FieldWrapper({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  const errorId = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-error`;

  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <span className="mt-2 block">{children}</span>
      {error ? (
        <span id={errorId} className="mt-2 block text-sm text-red-300">
          {error}
        </span>
      ) : null}
    </label>
  );
}
