import type { LeadFormData, LeadFormErrors } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{7,15}$/;

export function validateLeadForm(data: LeadFormData): LeadFormErrors {
  const errors: LeadFormErrors = {};

  if (!data.name.trim()) {
    errors.name = "Enter your full name.";
  }

  if (!data.workEmail.trim()) {
    errors.workEmail = "Enter your work email.";
  } else if (!EMAIL_REGEX.test(data.workEmail.trim())) {
    errors.workEmail = "Enter a valid email address.";
  }

  if (!data.company.trim()) {
    errors.company = "Enter your company name.";
  }

  if (data.phone.trim() && !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!data.message.trim()) {
    errors.message = "Tell us what your team needs.";
  }

  return errors;
}

export function isLeadFormValid(errors: LeadFormErrors): boolean {
  return Object.keys(errors).length === 0;
}
