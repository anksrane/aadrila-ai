import { useRef } from "react";

import { gsap, useGSAP } from "../../lib/gsap";
import { headingAnimation } from "../../animations/index";

import {abstarctBg, VisionIcon} from "../../assets";

function AboutHero() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  const leftCardRef = useRef(null);
  const rightCardRef = useRef(null);  

  useGSAP(()=> {
    // =========================
    // HEADING ANIMATION
    // =========================
    const headingItems = headingRef.current.querySelectorAll(".heading-animate");

    headingAnimation(
      headingItems,
      sectionRef.current
    );   

    // =========================
    // CARDS ANIMATION
    // =========================
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        toggleActions: "play none none none",
      },
    });

    // LEFT CARD
    tl.from(leftCardRef.current, {
      x: -120,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    })

    // RIGHT CARD
    .from(
      rightCardRef.current,
      {
        x: 120,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.5" // stagger overlap
    );    
  }, {scope: sectionRef});

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex justify-center items-center min-h-svh md:min-h-[clamp(650px,100vh,900px)] py-8"
    >
      {/* Background */}
      <img
        src={abstarctBg}
        alt="abstract background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* Outer container */}
      <div className="w-full px-4 py-10 md:py-28">
        <div className="" ref={headingRef}>
            <div className="w-full max-w-[540px] shadow-lg border rounded-[15px] bg-white text-center p-[30px] md:p-[50px] mx-auto">
                <h1 className="heading-animate font-raleway font-semibold text-[28px] md:text-[48px] text-text-darker mb-2 md:mb-4">About Us</h1>
                <p className="heading-animate font-manrope text-[16px] md:text-[20px] heading-gradient w-fit m-auto">Lorem ipsum dolor sit amet consectetur.</p>
            </div>

            {/* Animate From Left */}
            <div className="w-full mt-6 md:mt-16" ref={leftCardRef}>
                <div className="shadow-lg w-full lg:w-[65%] md:w-[60%] rounded-[15px] md:rounded-tr-full md:rounded-br-full border bg-white p-3">
                    <div className="flex justify-between items-start md:items-center gap-3 w-full lg:w-3/4 ms-auto flex-col-reverse md:flex-row">
                        <p className="md:text-end font-manrope font-medium text-[16px]">Lorem ipsum dolor, sit amet consectetur adipisicing.Laborum ut distinctio maiores quae deserunt ipsa?</p>
                        <div className="flex justify-between items-center flex-row-reverse md:flex-row gap-3 flex-1">
                          <h2 className="font-raleway font-bold text-[24px] border-l-4 border-l-[#CD6028] ps-3">Sub <br/>Heading</h2>
                          <div className="bg-primary p-3 rounded-full">
                            <img src={VisionIcon} alt="Vision" className="img-fluid min-w-[20px] md:min-w-[50px]" />
                          </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Animate From Right */}
            <div className="w-full mt-6 md:mt-16" ref={rightCardRef}>
                <div className="shadow-lg w-full lg:w-[65%] md:w-[60%] rounded-[15px] md:rounded-tl-full md:rounded-bl-full border bg-white p-3 ms-auto">
                    <div className="flex justify-between items-start md:items-center gap-3 w-full lg:w-3/4 flex-col md:flex-row">
                        <div className="flex justify-between items-center gap-3 ">
                          <div className="bg-primary p-3 rounded-full">
                            <img src={VisionIcon} alt="Vision" className="img-fluid min-w-[20px] md:min-w-[50px]" />
                          </div>                    
                          <h2 className="font-raleway font-bold text-[24px] border-l-4 border-l-[#CD6028] ps-3">Sub <br/>Heading</h2>                        
                        </div>
                        <p className="md:text-end font-manrope font-medium text-[16px]">Lorem ipsum dolor, sit amet consectetur adipisicing. Laborum ut distinctio maiores quae deserunt ipsa?</p>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  )
}

export default AboutHero
