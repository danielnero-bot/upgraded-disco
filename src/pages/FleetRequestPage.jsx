
import { useState } from "react";
import { FiArrowRight, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import FadeIn from "../components/FadeIn";
import PageIntro from "../components/PageIntro";
import { submitEnquiry } from "../lib/submitEnquiry";

const inputClass =
  "mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

const equipmentTypes = [
  "Flatbed Trailer",
  "Lowbed Trailer",
  "Heavy-Duty Truck",
  "Crane",
  "Prime Mover",
  "Tipper Truck",
  "Forklift",
  "Other Equipment",
];

export default function FleetRequestPage() {
  const [mode, setMode] = useState("customer");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const isCustomer = mode === "customer";

  function changeMode(nextMode) {
    setMode(nextMode);
    setError("");
    setReference("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setReference("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const data = new FormData(form);

    const equipment = data.get("equipment");
    const quantity = data.get("quantity");
    const location = data.get("location");
    const capacity = data.get("capacity");
    const availability = data.get("availability");
    const condition = data.get("condition");
    const duration = data.get("duration");
    const details = data.get("details");

    const requestDetails = isCustomer
      ? {
          equipment_type: equipment,
          quantity,
          operating_location: location,
          required_capacity: capacity,
          required_from: availability,
          hire_duration: duration,
          additional_requirements: details,
        }
      : {
          equipment_type: equipment,
          quantity,
          operating_location: location,
          equipment_capacity: capacity,
          availability: availability,
          equipment_condition: condition,
          supplier_notes: details,
        };

    try {
      const result = await submitEnquiry({
        request_type: isCustomer ? "fleet_customer" : "fleet_supplier",
        full_name: data.get("name"),
        company_name: data.get("company"),
        email: data.get("email"),
        phone: data.get("phone"),
        service_category: equipment,
        subject: isCustomer
          ? "Fleet and Equipment Request"
          : "Fleet Supplier Registration",
        message: details || (
          isCustomer
            ? "Customer equipment request."
            : "Fleet supplier registration."
        ),
        request_details: requestDetails,
        website: data.get("website"),
      });

      setReference(result.reference_number);
      form.reset();
    } catch (err) {
      setError(err.message || "Unable to submit your request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Fleet & Equipment"
        title="Let's put the right equipment to work."
        description="Request reliable transport and lifting equipment for your operations, or register your fleet as a potential equipment supplier to Kobbs Global."
        image="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2200&q=85"
        disableReveal
      />

      <section className="border-t border-slate-100 py-16 sm:py-20">
        <div className="container-x mx-auto max-w-5xl">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Fleet Services
            </p>
            <FadeIn>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                What would you like to do?
              </h2>
            </FadeIn>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Choose the appropriate option to continue.
            </p>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => changeMode("customer")}
              aria-pressed={isCustomer}
              className={`rounded-xl border p-6 text-left transition-all ${
                isCustomer
                  ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                  : "border-slate-200 bg-white hover:border-blue-200"
              }`}
            >
              <FiTruck className="size-7 text-blue-600" />
              <h3 className="mt-4 font-bold text-slate-900">
                Request Equipment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                I need trucks, trailers, cranes, or other equipment for a
                project or operation.
              </p>
            </button>

            <button
              type="button"
              onClick={() => changeMode("supplier")}
              aria-pressed={!isCustomer}
              className={`rounded-xl border p-6 text-left transition-all ${
                !isCustomer
                  ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                  : "border-slate-200 bg-white hover:border-blue-200"
              }`}
            >
              <FiTruck className="size-7 text-blue-600" />
              <h3 className="mt-4 font-bold text-slate-900">
                Register as a Fleet Supplier
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                I own or manage vehicles or equipment and want to work with
                Kobbs Global.
              </p>
            </button>
          </div>

          <form
            key={mode}
            onSubmit={handleSubmit}
            className="space-y-9 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-100/60 sm:p-9"
          >
            <section>
              <h3 className="text-lg font-bold text-slate-900">
                01. {isCustomer ? "Your Contact Information" : "Supplier Information"}
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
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
                  Email Address *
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
                    placeholder="Your phone number"
                    className={inputClass}
                  />
                </label>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            <section>
              <h3 className="text-lg font-bold text-slate-900">
                02. Equipment Details
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  Equipment Type *
                  <select
                    required
                    name="equipment"
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select equipment
                    </option>
                    {equipmentTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  Quantity *
                  <input
                    required
                    type="number"
                    name="quantity"
                    min="1"
                    max="10000"
                    placeholder="e.g. 2"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  {isCustomer ? "Required Capacity" : "Equipment Capacity"}
                  <input
                    name="capacity"
                    placeholder="e.g. 50 tonnes, 100T crane"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-700">
                  {isCustomer ? "Operating Location" : "Equipment Location"} *
                  <input
                    required
                    name="location"
                    placeholder="City, State, Country"
                    className={inputClass}
                  />
                </label>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            <section>
              <h3 className="text-lg font-bold text-slate-900">
                03. {isCustomer ? "Hire Requirements" : "Availability & Condition"}
              </h3>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  {isCustomer ? "Required Start Date" : "Available From"}
                  <input
                    type="date"
                    name="availability"
                    min={new Date().toISOString().split("T")[0]}
                    className={inputClass}
                  />
                </label>

                {isCustomer ? (
                  <label className="text-sm font-semibold text-slate-700">
                    Expected Hire Duration
                    <select name="duration" defaultValue="" className={inputClass}>
                      <option value="">Select duration</option>
                      <option>Less than one week</option>
                      <option>1–4 weeks</option>
                      <option>1–3 months</option>
                      <option>3–6 months</option>
                      <option>More than 6 months</option>
                      <option>To be discussed</option>
                    </select>
                  </label>
                ) : (
                  <label className="text-sm font-semibold text-slate-700">
                    Equipment Condition
                    <select name="condition" defaultValue="" className={inputClass}>
                      <option value="">Select condition</option>
                      <option>New</option>
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Under maintenance</option>
                    </select>
                  </label>
                )}
              </div>

              <label className="mt-5 block text-sm font-semibold text-slate-700">
                {isCustomer ? "Project / Usage Details" : "Additional Fleet Information"}
                <textarea
                  name="details"
                  rows={5}
                  placeholder={
                    isCustomer
                      ? "Describe your project, route, site conditions, and equipment requirements."
                      : "Describe your fleet, ownership, maintenance history, operator availability, and commercial arrangement."
                  }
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
                  {isCustomer
                    ? "Your equipment request has been received."
                    : "Your supplier registration has been received."}
                </p>
                <p className="mt-1">
                  Reference number: <strong>{reference}</strong>
                </p>
                <p className="mt-1">
                  Our team will review your submission and contact you.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-xs leading-relaxed text-slate-400">
                Submission does not guarantee equipment availability or
                supplier approval. All requests are subject to review.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Submitting..."
                  : isCustomer
                    ? "Submit Equipment Request"
                    : "Submit Supplier Registration"}
                {!isSubmitting && (
                  <FiArrowRight aria-hidden="true" className="size-4" />
                )}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Have a different enquiry?{" "}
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
