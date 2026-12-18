"use client";

import { useState } from "react";

type FieldKey = "name" | "email" | "company" | "message";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldKey, value: string): string {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      return trimmed ? "" : "Full name is required.";
    case "email":
      if (!trimmed) return "Company email is required.";
      return EMAIL_RE.test(trimmed) ? "" : "Enter a valid email address.";
    case "company":
      return trimmed ? "" : "Company name is required.";
    case "message":
      return trimmed.length >= 10
        ? ""
        : trimmed.length === 0
        ? "Message is required."
        : "Please provide at least 10 characters.";
  }
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [solution, setSolution] = useState("Energy & Microgrids");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [shaking, setShaking] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const triggerShake = (fields: FieldKey[]) => {
    const off: Partial<Record<FieldKey, boolean>> = {};
    setShaking(off);
    requestAnimationFrame(() => {
      const next: Partial<Record<FieldKey, boolean>> = {};
      for (const f of fields) next[f] = true;
      setShaking(next);
    });
    window.setTimeout(() => {
      setShaking({});
    }, 450);
  };

  const handleBlur = (field: FieldKey, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
    if (err) {
      triggerShake([field]);
    }
  };

  const handleChange = (
    field: FieldKey,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    if (touched[field] || errors[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values: Record<FieldKey, string> = { name, email, company, message };
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    const invalidFields: FieldKey[] = [];

    (Object.keys(values) as FieldKey[]).forEach((field) => {
      const err = validateField(field, values[field]);
      if (err) {
        nextErrors[field] = err;
        invalidFields.push(field);
      }
    });

    if (invalidFields.length > 0) {
      setTouched({ name: true, email: true, company: true, message: true });
      setErrors(nextErrors);
      triggerShake(invalidFields);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-surface text-ink-primary border border-border-subtle rounded-sm p-gutter-xl flex flex-col gap-gutter-md hero-enter">
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-[24px] text-motive-orange"
            aria-hidden="true"
          >
            check_circle
          </span>
          <h2 className="font-headline text-headline-md text-ink-primary">
            Message Received
          </h2>
        </div>
        <p className="font-body text-body-md text-ink-muted text-pretty">
          Thank you for reaching out to Motive regarding{" "}
          <strong className="text-ink-primary font-medium">{solution}</strong>.
          A specialist from our team will follow up shortly.
        </p>
        <div className="pt-gutter-sm">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setCompany("");
              setMessage("");
              setErrors({});
              setTouched({});
            }}
            className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-surface-dark-elevated transition-colors duration-state-change cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  const hasAnyError = Object.values(errors).some(Boolean);

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="bg-surface text-ink-primary border border-border-subtle rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md"
    >
      <div className="flex items-center justify-between border-b border-border-subtle pb-gutter-sm">
        <span className="font-label text-label-mono uppercase text-ink-muted">
          All fields are required.
        </span>
        {hasAnyError && (
          <span role="alert" className="font-label text-label-mono uppercase text-motive-orange">
            Please fix highlighted fields
          </span>
        )}
      </div>

      {/* 1. Full Name */}
      <div className={`flex flex-col gap-gutter-xs ${shaking.name ? "motive-shake" : ""}`}>
        <label htmlFor="contact-name" className="font-label text-label-mono uppercase text-ink-muted">
          Full Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          onBlur={() => handleBlur("name", name)}
          onChange={(e) => handleChange("name", e.target.value, setName)}
          placeholder="Chisomo Banda"
          className={`h-11 px-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none transition-colors ${
            errors.name
              ? "border-motive-orange"
              : "border-border-subtle focus:border-primary"
          }`}
        />
        {errors.name && (
          <p id="contact-name-error" role="alert" className="font-label text-[11px] text-motive-orange">
            {errors.name}
          </p>
        )}
      </div>

      {/* 2. Company Email & 3. Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className={`flex flex-col gap-gutter-xs ${shaking.email ? "motive-shake" : ""}`}>
          <label htmlFor="contact-email" className="font-label text-label-mono uppercase text-ink-muted">
            Company Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onBlur={() => handleBlur("email", email)}
            onChange={(e) => handleChange("email", e.target.value, setEmail)}
            placeholder="chisomo@company.mw"
            className={`h-11 px-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none transition-colors ${
              errors.email
                ? "border-motive-orange"
                : "border-border-subtle focus:border-primary"
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="font-label text-[11px] text-motive-orange">
              {errors.email}
            </p>
          )}
        </div>

        <div className={`flex flex-col gap-gutter-xs ${shaking.company ? "motive-shake" : ""}`}>
          <label htmlFor="contact-company" className="font-label text-label-mono uppercase text-ink-muted">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={company}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "contact-company-error" : undefined}
            onBlur={() => handleBlur("company", company)}
            onChange={(e) => handleChange("company", e.target.value, setCompany)}
            placeholder="Organization name"
            className={`h-11 px-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none transition-colors ${
              errors.company
                ? "border-motive-orange"
                : "border-border-subtle focus:border-primary"
            }`}
          />
          {errors.company && (
            <p id="contact-company-error" role="alert" className="font-label text-[11px] text-motive-orange">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      {/* 4. Solution Area */}
      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="contact-solution" className="font-label text-label-mono uppercase text-ink-muted">
          Products &amp; Services
        </label>
        <select
          id="contact-solution"
          name="solution"
          value={solution}
          onChange={(e) => setSolution(e.target.value)}
          className="h-11 px-gutter-md rounded-xs border border-border-subtle bg-surface text-body-md text-ink-primary focus:outline-none focus:border-primary"
        >
          <option value="Energy & Microgrids">Energy &amp; Microgrids (Solar, BESS, EVSE)</option>
          <option value="Industrial Batteries & Chargers">Industrial Batteries &amp; Chargers (ACT)</option>
          <option value="Private Wireless & Managed IT">Private Wireless &amp; Managed IT (GXC Onyx)</option>
          <option value="Infrastructure & EPC">Infrastructure &amp; EPC Construction</option>
        </select>
      </div>

      {/* 5. Message */}
      <div className={`flex flex-col gap-gutter-xs ${shaking.message ? "motive-shake" : ""}`}>
        <label htmlFor="contact-message" className="font-label text-label-mono uppercase text-ink-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          onBlur={() => handleBlur("message", message)}
          onChange={(e) => handleChange("message", e.target.value, setMessage)}
          placeholder="Tell us about your facility, fleet, or connectivity goals..."
          className={`p-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none transition-colors ${
            errors.message
              ? "border-motive-orange"
              : "border-border-subtle focus:border-primary"
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="font-label text-[11px] text-motive-orange">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex justify-end pt-gutter-xs">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-surface-dark-elevated transition-colors duration-state-change cursor-pointer"
        >
          <span>Submit</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </form>
  );
}
