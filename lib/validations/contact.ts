import { isValidPhoneNumber } from "libphonenumber-js/min";
import { z } from "zod";

export const defaultValidationMessages = {
  nameMin: "Please enter at least 2 characters.",
  emailInvalid: "Please enter a valid email address.",
  phoneRequired: "Please enter your phone number.",
  phoneInvalid: "Please enter a valid phone number.",
  messageMin: "Message must be at least 10 characters.",
  messageMax: "Message is too long (max 2000 characters).",
  experienceMax: "Background is too long (max 500 characters).",
  serviceRequired: "Please choose a service.",
  budgetRequired: "Please choose a budget range.",
  invalidSubmission: "Invalid submission.",
  invalidType: "Invalid form type.",
};

export type ContactValidationMessages = typeof defaultValidationMessages;

function optionalPhoneSchema(message: string) {
  return z
    .string()
    .optional()
    .refine((val) => !val || isValidPhoneNumber(val), { message });
}

function requiredPhoneSchema(messages: ContactValidationMessages) {
  return z
    .string()
    .trim()
    .min(1, messages.phoneRequired)
    .refine((val) => isValidPhoneNumber(val), { message: messages.phoneInvalid });
}

function baseFields(messages: ContactValidationMessages) {
  return {
    name: z.string().trim().min(2, messages.nameMin),
    email: z.string().trim().email(messages.emailInvalid),
    phone: optionalPhoneSchema(messages.phoneInvalid),
    message: z
      .string()
      .trim()
      .min(10, messages.messageMin)
      .max(2000, messages.messageMax),
    website: z
      .string()
      .optional()
      .refine((val) => !val?.trim(), messages.invalidSubmission),
    source: z.string().optional(),
    package: z.string().optional(),
  };
}

export function createHomeContactSchema(messages = defaultValidationMessages) {
  return z.object({
    type: z.literal("home"),
    ...baseFields(messages),
  });
}

export type BootcampEnrollMessages = {
  required: string;
  emailInvalid: string;
  phoneInvalid: string;
};

const defaultBootcampMessages: BootcampEnrollMessages = {
  required: "This field is required.",
  emailInvalid: defaultValidationMessages.emailInvalid,
  phoneInvalid: defaultValidationMessages.phoneInvalid,
};

/** Bootcamp enrollment: first name, last name, email and phone, all required. */
export function createBootcampContactSchema(
  messages: BootcampEnrollMessages = defaultBootcampMessages
) {
  return z.object({
    type: z.literal("bootcamp"),
    name: z.string().trim().min(1, messages.required).max(100),
    surname: z.string().trim().min(1, messages.required).max(100),
    email: z.string().trim().min(1, messages.required).email(messages.emailInvalid),
    phone: z
      .string()
      .trim()
      .min(1, messages.required)
      .refine((val) => isValidPhoneNumber(val), { message: messages.phoneInvalid }),
    website: z
      .string()
      .optional()
      .refine((val) => !val?.trim(), defaultValidationMessages.invalidSubmission),
    source: z.string().optional(),
  });
}

export function createInquirySchema(messages = defaultValidationMessages) {
  return z.object({
    type: z.literal("inquiry"),
    name: z.string().trim().min(2, messages.nameMin),
    email: z.string().trim().email(messages.emailInvalid),
    phone: requiredPhoneSchema(messages),
    service: z.string().trim().min(1, messages.serviceRequired),
    budget: z.string().trim().min(1, messages.budgetRequired),
    website: z
      .string()
      .optional()
      .refine((val) => !val?.trim(), messages.invalidSubmission),
    source: z.string().optional(),
  });
}

export function createContactApiSchema(messages = defaultValidationMessages) {
  return z.discriminatedUnion("type", [
    createHomeContactSchema(messages),
    createBootcampContactSchema(),
    createInquirySchema(messages),
  ]);
}

export type HomeContactFormValues = z.infer<
  ReturnType<typeof createHomeContactSchema>
>;
export type BootcampContactFormValues = z.infer<
  ReturnType<typeof createBootcampContactSchema>
>;
export type InquiryFormValues = z.infer<ReturnType<typeof createInquirySchema>>;

export const homeContactApiSchema = createHomeContactSchema();
export const bootcampContactApiSchema = createBootcampContactSchema();
export const contactApiSchema = createContactApiSchema();
