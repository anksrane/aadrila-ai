import { useRef } from "react";
import { addResponsiveAnimations } from "../../animations";
import { gsap, useGSAP } from "../../lib/gsap";

import {abstarctBg, Slide1, Slide2, Slide3} from "../../assets";
import {Button} from "../index";
import {CoverflowCarousel} from "../index";

function Hero() {
  const imagesArray = [Slide1, Slide2, Slide3];

  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      addResponsiveAnimations(mm, {
        desktop: () => {
          gsap.fromTo(
            leftRef.current,
            {
              x: -200,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
            }
          );

          gsap.fromTo(
            rightRef.current,
            {
              x: 200,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
            }
          );
        },
        mobile: () => {
          [leftRef.current, rightRef.current].forEach((element, index) => {
            gsap.fromTo(
              element,
              {
                y: 80,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                delay: index * 0.15,
                scrollTrigger: {
                  trigger: element,
                  start: "top 70%",
                  toggleActions: "play none none none",
                },
              }
            );
          });
        },
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );  

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full flex justify-center items-center min-h-0 md:min-h-[clamp(650px,100vh,900px)]"
    >
      {/* Background */}
      <img
        src={abstarctBg}
        alt="abstract background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* Outer container */}
      <div className="w-full px-4">
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-6 py-20 md:py-28">
          
          {/* LEFT CONTENT */}
          <div className="sm:max-w-[560px] text-center sm:text-left" ref={leftRef}>
            <h1 className="heading-gradient text-[28px] md:text-[48px] font-bold font-raleway w-fit">
              Heading
            </h1>

            <h2 className="mt-2 text-left text-[28px] md:text-[48px] leading-tight font-bold font-raleway text-text-darker">
              Sub Heading<br />
              & Sub Test
            </h2>

            <p className="mt-4 text-left text-[16px] md:text-[20px] text-text-dark font-manrope font-medium leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde assumenda dignissimos nostrum aspernatur quod, aliquam incidunt id delectus voluptatibus aperiam nihil voluptates rerum excepturi adipisci perspiciatis repellendus harum eveniet. Dolorum.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap gap-2 sm:gap-4 justify-center sm:justify-start">
              <Button variant="primary" className="w-full sm:w-fit">
                Get a Demo
              </Button>

              <Button variant="primary" className="w-full sm:w-fit">
                Explore Solutions
              </Button>
            </div>
          </div>

          {/* RIGHT ANIMATION HOLDER */}
          <div className="flex justify-center md:justify-start" ref={rightRef}>
            <CoverflowCarousel imagesArray={imagesArray}/>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
