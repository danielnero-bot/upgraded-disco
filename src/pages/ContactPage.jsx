
import { useState } from "react";
import { FiMail, FiMapPin, FiPhone, FiArrowRight } from "react-icons/fi";
import FadeIn from "../components/FadeIn";
import PageIntro from "../components/PageIntro";
import { submitEnquiry } from "../lib/submitEnquiry";

const contactMethods = [
  {
    icon: FiMapPin,
    label: "Operations Base",
    value:
      "Ambassador Nne Furo Kurubo, Model Secondary School Road, Onne, Port Harcourt, Rivers State.",
  },
  {
    icon: FiPhone,
    label: "Direct Dispatch Line",
    value: "08153222222",
    href: "tel:+2348153222222",
  },
  {
    icon: FiPhone,
    label: "Additional Contact",
    value: "08153522222",
    href: "tel:+2348153522222",
  },
  {
    icon: FiPhone,
    label: "Additional Contact",
    value: "09038869980",
    href: "tel:+2349038869980",
  },
  {
    icon: FiMail,
    label: "Logistics Email",
    value: "kobbs@kobbsglobal.com",
    href: "mailto:kobbs@kobbsglobal.com",
  },
];

const inputClass =
  "mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setReference("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const result = await submitEnquiry({
        request_type: "contact",
        full_name: formData.get("name"),
        company_name: formData.get("company"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        subject: formData.get("subject"),
        message: formData.get("message"),
        website: formData.get("website"),
      });

      setReference(result.reference_number);
      form.reset();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Get in Touch"
        title="Let's start a conversation."
        description="Have a question about our logistics operations, services, or business? Send our team a message and we'll get back to you."
        image="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2200&q=85"
        disableReveal
      />

      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              General Enquiries
            </span>

            <FadeIn>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                How can we help?
              </h2>
            </FadeIn>

            <FadeIn>
              <p className="mt-3 text-base text-slate-500">
                Complete the form below and a member of our team will respond
                to your enquiry.
              </p>
            </FadeIn>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5 rounded-2xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-100/60 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Full Name *
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                  Company / Organisation
                  <input
                    name="company"
                    autoComplete="organization"
                    placeholder="Company name (optional)"
                    className={inputClass}
                  />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                  Email Address *
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="Your phone number"
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-slate-700">
                Subject *
                <input
                  required
                  name="subject"
                  placeholder="What would you like to discuss?"
                  className={inputClass}
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Your Message *
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white p-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              {/* Honeypot field for basic spam protection */}
              <div
                aria-hidden="true"
                className="absolute -left-[10000px] h-px w-px overflow-hidden"
              >
                <label>
                  Leave this field empty
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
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
                    Your enquiry has been submitted successfully.
                  </p>
                  <p className="mt-1">
                    Your reference number is{" "}
                    <strong>{reference}</strong>. Keep it for future
                    correspondence.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>
                  {isSubmitting ? "Submitting..." : "Send Enquiry"}
                </span>
                {!isSubmitting && (
                  <FiArrowRight aria-hidden="true" className="size-4" />
                )}
              </button>

              <p className="text-xs text-slate-400">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-100/60 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Direct Contact
              </span>

              <FadeIn>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  Reach Our Team
                </h3>
              </FadeIn>

              <div className="mt-6 space-y-6">
                {contactMethods.map(({ icon: Icon, label, value, href }, index) => (
                  <FadeIn key={`${label}-${index}`}>
                    <div className="flex gap-4 border-t border-slate-100 pt-5">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <Icon aria-hidden="true" className="size-5" />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          {label}
                        </p>

                        {href ? (
                          <a
                            href={href}
                            className="mt-1 block text-sm font-semibold text-slate-900 transition-colors hover:text-blue-600"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700">
                            {value}
                          </p>
                        )}
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            <FadeIn>
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-6 text-sm leading-relaxed text-slate-500">
                <p className="font-semibold text-slate-800">
                  Need a quotation instead?
                </p>
                <p className="mt-2">
                  For transport projects, equipment requirements, cargo
                  specifications, and commercial pricing, use our dedicated
                  quotation request process.
                </p>
                <a
                  href="/request-quote"
                  className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
                >
                  Request a Quote
                  <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </FadeIn>
          </aside>
        </div>
      </section>
    </div>
  );
}
