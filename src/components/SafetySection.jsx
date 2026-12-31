import {
  FiShield,
  FiClipboard,
  FiUsers,
  FiAward,
} from "react-icons/fi";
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

export default function SafetySection({ useFadeIn = false }) {
  const BannerWrapper = useFadeIn ? "div" : Reveal;
  const BannerCopy = useFadeIn ? FadeIn : Reveal;
  const HeadingWrapper = useFadeIn ? "div" : Reveal;
  const SafeguardList = useFadeIn ? "div" : Reveal;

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

        <div className="space-y-6">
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
      </div>
    </section>
  );
}
