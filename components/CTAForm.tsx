"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";

type FormValues = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  whatsapp: "",
  businessName: "",
  website: "",
  message: "",
};

function validate(values: FormValues) {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Active Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.whatsapp.trim()) {
    errors.whatsapp = "WhatsApp Number is required.";
  }

  if (!values.businessName.trim()) {
    errors.businessName = "Business Name is required.";
  }

  return errors;
}

export default function CTAForm() {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(name: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      router.push("/thank-you");
    }, 450);
  }

  return (
    <section id="book-call" className="px-5 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-[#635bff]">
            Book the Call
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            1:1 Consultation
          </h2>
          <p className="mt-4 text-xl font-medium text-slate-800">
            Customized Strategy for Your Business
          </p>
          <p className="mt-5 max-w-md text-lg leading-8 text-slate-600">
            Fill the form below and book your free consultation call.
          </p>
          <div className="mt-7 flex items-center gap-3 text-sm font-medium text-slate-600">
            <ShieldCheck className="text-[#5d8dff]" size={20} aria-hidden="true" />
            We respect your privacy. No spam.
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Full Name"
              name="fullName"
              placeholder="Enter your full name"
              value={values.fullName}
              error={errors.fullName}
              onChange={updateField}
              required
            />
            <Field
              label="Active Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={values.email}
              error={errors.email}
              onChange={updateField}
              required
            />
            <Field
              label="WhatsApp Number"
              name="whatsapp"
              type="tel"
              placeholder="+977 98XXXXXXXX"
              value={values.whatsapp}
              error={errors.whatsapp}
              onChange={updateField}
              required
            />
            <Field
              label="Business Name"
              name="businessName"
              placeholder="Your business name"
              value={values.businessName}
              error={errors.businessName}
              onChange={updateField}
              required
            />
            <Field
              label="Website / Facebook URL"
              name="website"
              type="url"
              placeholder="https://"
              value={values.website}
              error={errors.website}
              onChange={updateField}
            />
            <div className="sm:col-span-2">
              <label htmlFor="message" className="text-sm font-semibold text-slate-900">
                Anything you want to say
              </label>
              <textarea
                id="message"
                name="message"
                value={values.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Tell me what you want to improve"
                rows={5}
                className="mt-2 w-full resize-none rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#5d8dff] focus:ring-4 focus:ring-[#5d8dff]/15"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#635bff] to-[#48b8ff] px-7 text-base font-semibold text-white shadow-lg shadow-blue-200/70 transition hover:translate-y-[-1px] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Booking..." : "Book Free Consultation"}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <p className="mt-4 text-center text-sm text-slate-500">
            We respect your privacy. No spam.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  value,
  error,
  required = false,
  onChange,
}: {
  label: string;
  name: keyof FormValues;
  type?: string;
  placeholder: string;
  value: string;
  error?: string;
  required?: boolean;
  onChange: (name: keyof FormValues, value: string) => void;
}) {
  const inputId = `field-${name}`;

  return (
    <div>
      <label htmlFor={inputId} className="text-sm font-semibold text-slate-900">
        {label}
        {required ? <span className="text-[#635bff]"> *</span> : null}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className="mt-2 h-12 w-full rounded-md border border-slate-300 bg-white px-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#5d8dff] focus:ring-4 focus:ring-[#5d8dff]/15"
      />
      {error ? (
        <p id={`${inputId}-error`} className="mt-2 text-sm font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
