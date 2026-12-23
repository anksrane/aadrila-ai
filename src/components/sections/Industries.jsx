import React, { useRef } from 'react';
import { addResponsiveAnimations, animateReveal, headingAnimation } from "../../animations/index";
import { gsap, useGSAP } from "../../lib/gsap";

import {IndustryCard} from "../index";

import { Healthcare_Icon, Insurance_Icon, Lending_Icon, circle_bg_1 } from "../../assets";

function Industries() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // =========================
      // HEADING ANIMATION
      // =========================
      const headingItems =
        headingRef.current.querySelectorAll(".heading-animate");

        headingAnimation(
            headingItems,
            sectionRef.current
        ); 

        // =========================
        // DESKTOP CARD ANIMATION
        // Order: 3rd -> 2nd -> 1st
        // Scroll Controlled
        // =========================
        addResponsiveAnimations(mm, {
          desktop: () => {
            const desktopOrder = [
              cardsRef.current[2],
              cardsRef.current[1],
              cardsRef.current[0],
            ];

            animateReveal({
              targets: desktopOrder,
              trigger: sectionRef.current,
              from: { y: 120 },
              to: { y: 0, ease: "power2.out", stagger: 0.25 },
              start: "top 65%",
              end: "top 20%",
              scrub: 2,
            });
          },
          mobile: () => {
            animateReveal({
              targets: cardsRef.current,
              trigger: sectionRef.current,
              from: { y: 100 },
              to: { y: 0, ease: "power2.out", stagger: 0.2 },
              start: "top 75%",
              end: "top 25%",
              scrub: 2,
            });
          },
        });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );
  

  return (
    <section id="industries" className="relative w-full min-h-dvh flex items-center overflow-hidden py-8" ref={sectionRef}>
        {/* Background */}
        <img
            src={circle_bg_1}
            alt="abstract background"
            className="absolute left-[-20%] top-1/2 -translate-y-1/2 w-[900px] opacity-60 -z-10"
        />        
        <div className='relative w-full px-4'>
            <div className="max-w-xl" ref={headingRef}>
                <h1 className="heading-animate heading-gradient text-[20px] md:text-[24px] font-bold font-manrope w-fit">
                    Heading
                </h1>
                <h2 className="heading-animate mt-2 text-[28px] md:text-[48px] leading-tight font-semibold font-raleway text-text-darker">
                    Industries
                </h2> 
            </div>           
            <div className='relative grid grid-cols-1 gap-5 md:gap-0 md:grid-cols-3 justify-items-center mt-5 md:mt-10 2xl:mt-16 min-h-[500px] max-w-6xl mx-auto'>
                <IndustryCard
                    ref={(el) => (cardsRef.current[0] = el)}
                    icon={Insurance_Icon}
                    title="Title 1"
                    text="Automate claims processing with accurate document validation."
                    className="border md:absolute md:bottom-0 md:left-0"   
                />

                <IndustryCard
                    ref={(el) => (cardsRef.current[1] = el)}
                    icon={Lending_Icon}
                    title="Title 2"
                    text="Automate claims processing with accurate document validation."
                    className="border md:absolute md:inset-0 md:m-auto md:w-fit md:h-fit"
                />

                <IndustryCard
                    ref={(el) => (cardsRef.current[2] = el)}
                    icon={Healthcare_Icon}
                    title="Title 3"
                    text="Automate claims processing with accurate document validation."
                    className="border md:absolute md:top-0 md:right-0"         
                />                
            </div>
        </div>
    </section>
  )
}

export default Industries
