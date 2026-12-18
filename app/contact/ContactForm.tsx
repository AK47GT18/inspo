"use client";

import { useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [solution, setSolution] = useState("Energy & Microgrids");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, boolean> = {};
    if (!name.trim()) nextErrors.name = true;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = true;
    }
    if (!company.trim()) nextErrors.company = true;
    if (!message.trim()) nextErrors.message = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeKey((k) => k + 1);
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
            }}
            className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-xs bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-surface-dark-elevated transition-colors duration-state-change cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      key={shakeKey}
      noValidate
      onSubmit={handleSubmit}
      className={`bg-surface text-ink-primary border border-border-subtle rounded-sm p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md ${
        shakeKey > 0 ? "motive-shake" : ""
      }`}
    >
      <div className="flex items-center justify-between border-b border-border-subtle pb-gutter-sm">
        <span className="font-label text-label-mono uppercase text-ink-muted">
          All fields are required.
        </span>
        {Object.keys(errors).length > 0 && (
          <span role="alert" className="font-label text-label-mono uppercase text-motive-orange">
            Please complete highlighted fields
          </span>
        )}
      </div>

      {/* 1. Full Name */}
      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="contact-name" className="font-label text-label-mono uppercase text-ink-muted">
          Full Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors((prev) => ({ ...prev, name: false }));
          }}
          placeholder="Alex Morgan"
          className={`h-11 px-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none ${
            errors.name
              ? "border-motive-orange"
              : "border-border-subtle focus:border-primary"
          }`}
        />
      </div>

      {/* 2. Company Email & 3. Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="contact-email" className="font-label text-label-mono uppercase text-ink-muted">
            Company Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: false }));
            }}
            placeholder="alex@company.com"
            className={`h-11 px-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none ${
              errors.email
                ? "border-motive-orange"
                : "border-border-subtle focus:border-primary"
            }`}
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="contact-company" className="font-label text-label-mono uppercase text-ink-muted">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              setErrors((prev) => ({ ...prev, company: false }));
            }}
            placeholder="Organization name"
            className={`h-11 px-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none ${
              errors.company
                ? "border-motive-orange"
                : "border-border-subtle focus:border-primary"
            }`}
          />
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
      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="contact-message" className="font-label text-label-mono uppercase text-ink-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((prev) => ({ ...prev, message: false }));
          }}
          placeholder="Tell us about your facility, fleet, or connectivity goals..."
          className={`p-gutter-md rounded-xs border bg-surface text-body-md text-ink-primary placeholder:text-ink-muted/60 focus:outline-none ${
            errors.message
              ? "border-motive-orange"
              : "border-border-subtle focus:border-primary"
          }`}
        />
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
