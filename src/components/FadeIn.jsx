
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function FadeIn({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  y = 35,
  once = true,
}) {
  const elementRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        elementRef.current,
        {
          opacity: 0,
          y,
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: elementRef.current,
            start: "top 88%",
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        }
      );
    },
    { scope: elementRef }
  );

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}
