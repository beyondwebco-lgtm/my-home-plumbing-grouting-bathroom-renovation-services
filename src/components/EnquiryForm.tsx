"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, ExternalLink, AlertCircle, Calendar, MapPin, Phone, User, Wrench, FileText } from "lucide-react";
import { enquiryServices } from "@/data/site-content";
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppUrl,
  type WhatsAppEnquiryData,
} from "@/config/site";

type FormErrors = Partial<Record<keyof WhatsAppEnquiryData, string>>;

function matchServiceParam(param: string | null): string {
  if (!param) return "Plumbing";
  const matched = enquiryServices.find(
    (s) => s.toLowerCase() === param.toLowerCase()
  );
  return matched ?? "Plumbing";
}

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const searchParams = useSearchParams();
  const initialService = matchServiceParam(searchParams.get("service"));

  const [formData, setFormData] = useState<WhatsAppEnquiryData>(() => ({
    name: "",
    phone: "",
    location: "",
    service: initialService,
    description: "",
    preferredDate: "",
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }

    const digits = formData.phone.replace(/\D/g, "");
    if (!digits || digits.length < 8 || digits.length > 15) {
      nextErrors.phone = "Please enter a valid mobile number.";
    }

    if (!formData.location.trim()) {
      nextErrors.location = "Please enter your area or location.";
    }

    if (!formData.service.trim()) {
      nextErrors.service = "Please select a required service.";
    }

    if (!formData.description.trim() || formData.description.trim().length < 8) {
      nextErrors.description =
        "Please briefly describe the plumbing, grouting, or renovation issue.";
    }

    if (!formData.preferredDate.trim()) {
      nextErrors.preferredDate = "Please select a preferred service date.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const message = buildWhatsAppEnquiryMessage(formData);
    const url = buildWhatsAppUrl(message);
    setPreparedUrl(url);

    // Open WhatsApp redirect without showing a false backend-submission success message.
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      // Fallback for popup blockers: keep link visibly clickable inside the notice below.
      window.location.href = url;
    }
  };

  const updateField = <K extends keyof WhatsAppEnquiryData>(
    key: K,
    value: WhatsAppEnquiryData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (preparedUrl) {
      setPreparedUrl(null);
    }
  };

  const todayIso = new Date().toISOString().split("T")[0];

  const inputBase =
    "w-full rounded-[10px] border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-slate-400 transition-colors focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/15";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-border-subtle bg-white shadow-[0_14px_40px_rgba(16,42,67,0.06)] ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div className="mb-6">
        <h3 className="font-heading text-xl font-extrabold text-navy sm:text-2xl">
          Book a Service or Request a Quote
        </h3>
        <p className="mt-1.5 text-sm text-slate-muted">
          Complete the form below to open WhatsApp with your formatted service
          enquiry ready to send.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy"
          >
            <User className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="e.g., Arjun Mehta"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className={`${inputBase} ${
              errors.name ? "border-red-500" : "border-border-subtle"
            }`}
          />
          {errors.name && (
            <p id="error-name" className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="enquiry-phone"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy"
          >
            <Phone className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g., +91 98765 43210"
            value={formData.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            className={`${inputBase} ${
              errors.phone ? "border-red-500" : "border-border-subtle"
            }`}
          />
          {errors.phone && (
            <p id="error-phone" className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="enquiry-location"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy"
          >
            <MapPin className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            Location <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            placeholder="Area / Neighbourhood / City"
            value={formData.location}
            onChange={(e) => updateField("location", e.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "error-location" : undefined}
            className={`${inputBase} ${
              errors.location ? "border-red-500" : "border-border-subtle"
            }`}
          />
          {errors.location && (
            <p id="error-location" className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.location}
            </p>
          )}
        </div>

        {/* Required Service */}
        <div>
          <label
            htmlFor="enquiry-service"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy"
          >
            <Wrench className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            Required Service <span className="text-red-600">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            value={formData.service}
            onChange={(e) => updateField("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            className={`${inputBase} ${
              errors.service ? "border-red-500" : "border-border-subtle"
            }`}
          >
            {enquiryServices.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.service}
            </p>
          )}
        </div>

        {/* Preferred Service Date */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-date"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy"
          >
            <Calendar className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            Preferred Service Date <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-date"
            name="preferredDate"
            type="date"
            min={todayIso}
            value={formData.preferredDate}
            onChange={(e) => updateField("preferredDate", e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "error-date" : undefined}
            className={`${inputBase} ${
              errors.preferredDate ? "border-red-500" : "border-border-subtle"
            }`}
          />
          {errors.preferredDate && (
            <p id="error-date" className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* Problem Description */}
        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-description"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-navy"
          >
            <FileText className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            Problem Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="enquiry-description"
            name="description"
            rows={4}
            placeholder="Describe the leakage, tile grouting issue, fittings, or bathroom renovation scope..."
            value={formData.description}
            onChange={(e) => updateField("description", e.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "error-description" : undefined}
            className={`${inputBase} resize-y ${
              errors.description ? "border-red-500" : "border-border-subtle"
            }`}
          />
          {errors.description && (
            <p
              id="error-description"
              className="mt-1 flex items-center gap-1 text-xs text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.description}
            </p>
          )}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#1F9D55] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(31,157,85,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#198749] sm:text-[15px]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Continue to WhatsApp Enquiry
      </button>

      <p className="mt-3 text-center text-xs text-slate-muted">
        No data is stored on this website. Submitting redirects you directly to
        WhatsApp to send your enquiry.
      </p>

      {/* Honest redirect fallback notice — NOT a false submission success message */}
      {preparedUrl && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-aqua/40 bg-aqua/10 p-4 text-sm text-navy"
        >
          <p className="font-semibold">
            WhatsApp enquiry message prepared — please send it in WhatsApp to complete
            your request.
          </p>
          <p className="mt-1 text-xs text-slate-muted">
            If WhatsApp did not open automatically, click the button below:
          </p>
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue"
          >
            Open WhatsApp Message
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </form>
  );
}
