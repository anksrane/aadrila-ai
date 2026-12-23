import { useRef } from "react";

import { useGSAP } from "../../lib/gsap";
import { headingAnimation } from "../../animations/index";

import { BlogCarousel } from '../index';

export default function Blogs() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useGSAP(()=> {
    // =========================
    // HEADING ANIMATION
    // =========================
    const headingItems = headingRef.current.querySelectorAll(".heading-animate");

    headingAnimation(
      headingItems,
      sectionRef.current
    );   
  }, {scope: sectionRef});

  return (
    <div 
      ref={sectionRef}
      className='py-8 md:py-24'>
        <div ref={headingRef}>
          <h1 className="heading-animate text-text-darker text-[30px] md:text-[48px] font-semibold font-raleway text-center mb-3 md:mb-5">
              Heading
          </h1>
          <p className='heading-animate heading-gradient text-center text-[18px] md:text-[24px] font-manrope'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. <br/>Lorem Ipsum has been the industry's standard.</p>
        </div>

        <BlogCarousel />
    </div>
  )
}
