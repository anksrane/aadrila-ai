import { useRef } from "react";

import { addResponsiveAnimations, animateReveal } from "../../animations";
import { gsap, useGSAP } from "../../lib/gsap";

import { Button } from "../index";

export default function ProductFeatureBlock({
  badge,
  title,
  features = [],
  benefits = [],
  image,
  reversed = false,
}) {
  const blockRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    addResponsiveAnimations(mm, {
      desktop: () => {
        animateReveal({
          targets: textRef.current,
          trigger: blockRef.current,
          from: { x: reversed ? 100 : -100 },
          to: { x: 0, ease: "none" },
          start: "top 85%",
          end: "top 40%",
          scrub: true,
        });

        animateReveal({
          targets: imageRef.current,
          trigger: blockRef.current,
          from: { x: reversed ? -100 : 100 },
          to: { x: 0, ease: "none" },
          start: "top 85%",
          end: "top 40%",
          scrub: true,
        });
      },
      mobile: () => {
        animateReveal({
          targets: [textRef.current, imageRef.current],
          trigger: blockRef.current,
          from: { y: 80 },
          to: { y: 0, ease: "none", stagger: 0.15 },
          start: "top 90%",
          end: "top 55%",
          scrub: true,
        });
      },
    });

    return () => mm.revert();
  }, { scope: blockRef });  

  return (
    <div 
      ref={blockRef}
      className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-16 py-5 md:py-10">
      {/* TEXT SIDE */}
      <div 
        ref={textRef}
        className={reversed ? "md:order-2" : "md:order-1"}>
        <span className="inline-block px-[24px] py-[10px] md:py-[16px] rounded-[50px] btn-gradient text-[20px] font-bold font-manrope mb-3">
          {badge}
        </span>

        <h3 className="text-[24px] md:text-[32px] font-bold font-raleway text-text-darker">
          {title}
        </h3>

        <p className="mt-4 font-bold font-raleway text-[18px] md:text-[20px] text-text-grey">
          Features:
        </p>
        <ul className="list-disc ml-5 space-y-1 mt-1 text-[16px] text-text-grey font-regular font-manrope">
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>

        <p className="mt-4 font-bold font-raleway text-[18px] md:text-[20px] text-text-grey">
          Benefits:
        </p>
        <ul className="list-disc ml-5 space-y-1 mt-1 text-[16px] text-text-grey font-regular font-manrope">
          {benefits.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-4">
          <Button variant="primary" className="w-full sm:w-fit">Learn More</Button>
          <Button variant="primary" className="w-full sm:w-fit">Schedule a Demo</Button>
        </div>
      </div>

      {/* IMAGE SIDE */}
      <div
        ref={imageRef}
        className={`flex justify-center ${
          reversed ? "md:order-1 md:justify-start" : "md:order-2 md:justify-end"
        }`}
      >
        <img
          src={image}
          alt={title}
          className="w-full rounded-[28px] shadow-lg object-cover"
        />
      </div>
    </div>
  );
}
