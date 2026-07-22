"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { validateLeadForm, isLeadFormValid } from "@/lib/validators";
import { cn } from "@/lib/utils";
import type { LeadFormData, LeadFormErrors, ApiResponse } from "@/types";

const INITIAL_STATE: LeadFormData = {
  name: "",
  workEmail: "",
  company: "",
  phone: "",
  message: "",
};

type SubmitState = "idle" | "submitting" | "success" | "error";

export function LeadCaptureForm() {
  const [formData, setFormData] = useState<LeadFormData>(INITIAL_STATE);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  function handleChange(field: keyof LeadFormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateLeadForm(formData);
    setErrors(validationErrors);

    if (!isLeadFormValid(validationErrors)) {
      return;
    }

    setSubmitState("submitting");
    setServerMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result: ApiResponse = await response.json();

      if (!response.ok || !result.success) {
        setSubmitState("error");
        setServerMessage(result.message || "Something went wrong. Please try again.");
        return;
      }

      setSubmitState("success");
      setServerMessage(result.message);
      setFormData(INITIAL_STATE);
    } catch {
      setSubmitState("error");
      setServerMessage("Network error. Please try again in a moment.");
    }
  }

  if (submitState === "success") {
    return (
      <section id="lead-form" className="section-padding bg-paper">
        <Container className="max-w-xl text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-amber-dark" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-semibold text-ink">
            Thanks — we&apos;ll be in touch.
          </h2>
          <p className="mt-2 text-graphite/75">{serverMessage}</p>
          <Button
            variant="ghost"
            className="mt-6"
            onClick={() => setSubmitState("idle")}
          >
            Submit another enquiry
          </Button>
        </Container>
      </section>
    );
  }

  return (
    <section id="lead-form" className="section-padding bg-paper">
      <Container className="max-w-2xl">
        <SectionHeading
          align="center"
          eyebrow="Get in touch"
          title="Get expert guidance for your team's success."
          description="Tell us about your team and we'll come back with a program that fits."
        />

        <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="name"
              label="Full name"
              value={formData.name}
              onChange={(v) => handleChange("name", v)}
              error={errors.name}
              autoComplete="name"
            />
            <Field
              id="workEmail"
              label="Work email"
              type="email"
              value={formData.workEmail}
              onChange={(v) => handleChange("workEmail", v)}
              error={errors.workEmail}
              autoComplete="email"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="company"
              label="Company"
              value={formData.company}
              onChange={(v) => handleChange("company", v)}
              error={errors.company}
              autoComplete="organization"
            />
            <Field
              id="phone"
              label="Phone (optional)"
              type="tel"
              value={formData.phone}
              onChange={(v) => handleChange("phone", v)}
              error={errors.phone}
              autoComplete="tel"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
              What does your team need?
            </label>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={cn(
                "w-full rounded-xl border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-amber",
                errors.message ? "border-red-400" : "border-ink/15"
              )}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-sm text-red-500">
                {errors.message}
              </p>
            )}
          </div>

          {submitState === "error" && serverMessage && (
            <p className="text-sm text-red-500" role="alert">
              {serverMessage}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitState === "submitting"}
            className="w-full sm:w-fit sm:self-center sm:px-12"
          >
            {submitState === "submitting" ? "Sending..." : "Submit enquiry"}
          </Button>
        </form>
      </Container>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}

function Field({ id, label, value, onChange, error, type = "text", autoComplete }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full rounded-xl border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-amber",
          error ? "border-red-400" : "border-ink/15"
        )}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
