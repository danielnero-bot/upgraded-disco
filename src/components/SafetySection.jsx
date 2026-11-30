import {
  FiShield,
  FiClipboard,
  FiUsers,
  FiAward,
  FiArrowUpRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";
import Reveal from "./Reveal";

const safeguards = [
  {
    icon: FiClipboard,
    title: "Journey Management Plans",
    text: "Precise route mapping with speed constraints, driver-rest schedules, hazard locations, and designated emergency muster points.",
  },
  {
    icon: FiUsers,
    title: "Pre-Mobilization Audits",
    text: "Mandatory mechanical inspections paired with daily safety toolbox talks that address assignment-specific risks.",
  },
  {
    icon: FiAward,
    title: "Certified Operational Crews",
    text: "Heavy-duty drivers, crane operators, and rigging personnel holding accredited technical certifications for heavy lifting.",
  },
];

const documents = [
  "Corporate HSE Management Manual",
  "Standard Journey Management Plan Template",
  "Project Risk Assessment Matrix (RAM)",
  "Nigerian Content Compliance Dossier",
];

export default function SafetySection({ useFadeIn = false }) {
  const BannerWrapper = useFadeIn ? "div" : Reveal;
  const BannerCopy = useFadeIn ? FadeIn : Reveal;
  const HeadingWrapper = useFadeIn ? "div" : Reveal;
  const SafeguardList = useFadeIn ? "div" : Reveal;
  const ComplianceAside = useFadeIn ? "aside" : Reveal;

  return (
    <section id="safety" className="border-y border-steel-200 bg-steel-50 py-24 lg:py-32">
      <div className="container-x">
        {/* Banner */}
        <BannerWrapper
          {...(!useFadeIn ? { as: "div", stagger: 0.08 } : {})}
          className="mb-12 flex flex-col gap-4 rounded-[var(--radius-card)] border border-steel-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex size-11 items-center justify-center rounded-[var(--radius-card)] bg-steel-100 text-navy-900">
              <FiShield aria-hidden="true" className="size-6 shrink-0" />
            </div>
            <BannerCopy {...(!useFadeIn ? { as: "div", stagger: 0.08 } : {})}>
              <p className="text-base font-bold text-navy-900">
                Safety First · Operational Integrity · Zero-Harm Mandate
              </p>
              <p className="text-xs text-steel-600">
                Every mile surveyed, every lift calculated, zero compromise.
              </p>
            </BannerCopy>
          </div>
          <span className="w-fit rounded-[var(--radius-card)] border border-steel-200 bg-steel-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-800 shadow-xs">
            Zero-Harm Policy
          </span>
        </BannerWrapper>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <HeadingWrapper {...(!useFadeIn ? { as: "div", stagger: 0.08 } : {})}>
              <div className="mb-3 inline-flex items-center gap-2 rounded-[var(--radius-card)] border border-steel-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy-800 shadow-xs">
                <span className="size-1.5 rounded-full bg-accent" />
                <span>Field HSE Governance</span>
              </div>
              {useFadeIn ? (
                <FadeIn>
                  <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                    Rigorous safety standards on every haul and lift
                  </h2>
                </FadeIn>
              ) : (
                <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                  Rigorous safety standards on every haul and lift
                </h2>
              )}
              {useFadeIn ? (
                <FadeIn>
                  <p className="mt-4 text-base leading-relaxed text-steel-600">
                    In heavy industrial transport and engineered craneage, safety is the prerequisite for all operations. We combine systematic risk engineering, strict equipment certifications, and trained personnel.
                  </p>
                </FadeIn>
              ) : (
                <p className="mt-4 text-base leading-relaxed text-steel-600">
                  In heavy industrial transport and engineered craneage, safety is the prerequisite for all operations. We combine systematic risk engineering, strict equipment certifications, and trained personnel.
                </p>
              )}
            </HeadingWrapper>

            <SafeguardList
              {...(!useFadeIn ? { as: "div", stagger: 0.1 } : {})}
              className="space-y-4"
            >
              {safeguards.map(({ icon: Icon, title, text }) => {
                const card = (
                  <article
                    key={useFadeIn ? undefined : title}
                    className="flex gap-4 rounded-[var(--radius-card)] border border-steel-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-navy-700"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-card)] bg-steel-100 text-navy-900">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy-900">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-steel-600">
                        {text}
                      </p>
                    </div>
                  </article>
                );
                return useFadeIn ? (
                  <FadeIn key={title}>{card}</FadeIn>
                ) : (
                  card
                );
              })}
            </SafeguardList>
          </div>

          <ComplianceAside
            {...(!useFadeIn ? { as: "aside" } : {})}
            className="rounded-[var(--radius-card)] border border-steel-200 bg-white p-7 shadow-xs lg:col-span-5"
          >
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-700">
              <FiShield aria-hidden="true" />
              <span>Compliance Documentation</span>
            </div>
            {useFadeIn ? (
              <FadeIn>
                <h3 className="text-2xl font-bold text-navy-900">
                  Client Audit Packs & Manuals
                </h3>
              </FadeIn>
            ) : (
              <h3 className="text-2xl font-bold text-navy-900">
                Client Audit Packs & Manuals
              </h3>
            )}
            {useFadeIn ? (
              <FadeIn>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-600">
                  Contract vetting and procurement teams can request our verified HSE policy documents and pre-qualification packages.
                </p>
              </FadeIn>
            ) : (
              <p className="mt-2.5 text-sm leading-relaxed text-steel-600">
                Contract vetting and procurement teams can request our verified HSE policy documents and pre-qualification packages.
              </p>
            )}

            <ul className="my-6 divide-y divide-steel-200 border-y border-steel-200">
              {documents.map((document) => (
                <li
                  key={document}
                  className="flex items-center justify-between gap-3 py-3.5 text-xs"
                >
                  <span className="font-semibold text-navy-900">{document}</span>
                  <span className="shrink-0 rounded-[var(--radius-card)] bg-steel-100 px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-navy-700">
                    Available
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3">
              <Link
                to="/safety"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-accent px-4 py-2.5 text-sm font-bold text-navy-950 shadow-xs transition-colors hover:bg-accent-hover active:scale-[0.98]"
              >
                <span>View HSE Policies</span>
                <FiArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-card)] border border-steel-200 bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:border-steel-400 hover:bg-steel-50"
              >
                <span>Request Verification Package</span>
                <FiArrowUpRight aria-hidden="true" className="size-4 text-steel-400" />
              </Link>
            </div>
          </ComplianceAside>
        </div>
      </div>
    </section>
  );
}
