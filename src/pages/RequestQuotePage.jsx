
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import FadeIn from "../components/FadeIn";
import PageIntro from "../components/PageIntro";
import { submitEnquiry } from "../lib/SubmitEnquiry";

const inputClass =
  "mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

const services = [
  "Haulage & Overland Transportation",
  "Heavy Lift & Engineered Craneage",
  "Rig Move & Oilfield Relocation",
  "Industrial Equipment Leasing",
  "Other Integrated Logistics",
];

export default function RequestQuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setReference("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const data = new FormData(form);

    const requestDetails = {
      cargo_description: data.get("cargo"),
      cargo_weight: data.get("weight"),
      cargo_dimensions: data.get("dimensions"),
      origin: data.get("origin"),
      destination: data.get("destination"),
      preferred_date: data.get("date"),
      frequency: data.get("frequency"),
      additional_requirements: data.get("requirements"),
    };

    try {
      const result = await submitEnquiry({
        request_type: "quote",
        full_name: data.get("name"),
        company_name: data.get("company"),
        email: data.get("email"),
        phone: data.get("phone"),
        service_category: data.get("service"),
        subject: `Quote Request - ${data.get("service")}`,
        message: data.get("requirements") || "Commercial quotation requested.",
        request_details: requestDetails,
        website: data.get("website"),
      });

      setReference(result.reference_number);
      form.reset();
    } catch (err) {
      setError(err.message || "Unable to submit your quote request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Commercial Enquiries"
        title="Request a logistics quotation."
        description="Share your project requirements, cargo details, and delivery locations. Our team will review your request and assess the right operational solution."
        image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2200&q=85"
        disableReveal
      />

      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="container-x mx-auto max-w-5xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Quote Request Form
            </p>
            <FadeIn>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Tell us about your project
              </h2>
            </FadeIn>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Fields marked with * are required. The more accurate your
              information, the better we can assess your requirements.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-100/60 sm:p-9"
          >
            <section>
              <h3 className="text-lg font-bold text-slate-900">
                01. Contact Information
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Who should our commercial team contact?
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  Full Name *
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Company / Organisation
                  <input
                    name="company"
                    autoComplete="organization"
                    placeholder="Company name"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Work Email *
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Phone Number *
                  <input
                    required
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="e.g. 08012345678"
                    className={inputClass}
                  />
                </label>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            <section>
              <h3 className="text-lg font-bold text-slate-900">
                02. Service Requirements
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Select the service you need.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Required Service *
                  <select
                    required
                    name="service"
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Cargo / Equipment Description *
                  <input
                    required
                    name="cargo"
                    placeholder="What needs to be transported or handled?"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Estimated Weight / Tonnage
                  <input
                    name="weight"
                    placeholder="e.g. 25 tonnes"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">
                  Cargo Dimensions
                  <input
                    name="dimensions"
                    placeholder="Length × width × height (e.g. 12m × 3m × 4m)"
                    className={inputClass}
                  />
                </label>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            <section>
              <h3 className="text-lg font-bold text-slate-900">
                03. Route & Schedule
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Help us understand where and when the operation is required.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  Origin / Collection Location *
                  <input
                    required
                    name="origin"
                    placeholder="Where does the operation start?"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Destination *
                  <input
                    required
                    name="destination"
                    placeholder="Where should it be delivered?"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Preferred Start Date
                  <input
                    type="date"
                    name="date"
                    min={new Date().toISOString().split("T")[0]}
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Operation Frequency
                  <select
                    name="frequency"
                    defaultValue="One-time"
                    className={inputClass}
                  >
                    <option>One-time</option>
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>Long-term contract</option>
                  </select>
                </label>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            <section>
              <h3 className="text-lg font-bold text-slate-900">
                04. Additional Requirements
              </h3>

              <label className="mt-5 block text-sm font-semibold text-slate-700">
                Project Notes
                <textarea
                  name="requirements"
                  rows={5}
                  placeholder="Describe site access conditions, special handling requirements, permits, timelines, or anything else we should know."
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>
            </section>

            <div
              aria-hidden="true"
              className="absolute -left-[10000px] h-px w-px overflow-hidden"
            >
              <label>
                Leave this field empty
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {reference && (
              <div
                role="status"
                className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800"
              >
                <p className="font-semibold">
                  Your quotation request has been received.
                </p>
                <p className="mt-1">
                  Reference number: <strong>{reference}</strong>
                </p>
                <p className="mt-1">
                  Keep this reference for future correspondence.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-xs leading-relaxed text-slate-400">
                Submitting this form does not constitute a confirmed booking
                or contract. Our team will review your requirements and
                contact you.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Submit Quote Request"}
                {!isSubmitting && (
                  <FiArrowRight aria-hidden="true" className="size-4" />
                )}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Just have a general question?{" "}
            <Link
              to="/contact"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Contact our team
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
