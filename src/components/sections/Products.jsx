import { useRef } from "react";

import { useGSAP } from "../../lib/gsap";
import { headingAnimation } from "../../animations/index";

import {ProductFeatureBlock} from "../index";

import { Sidebanner1, Sidebanner2, Sidebanner3 } from "../../assets/index";

export default function Products() {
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
    <section
      id="products"
      ref={sectionRef}
      className="w-full flex justify-center py-8 md:py-24 scroll-mt-[88px]"
    >
      <div className="w-full px-4">
        <div className="mx-auto" ref={headingRef}>
          
          {/* Section Heading */}
          <h2 className="heading-animate font-manrope font-bold text-[20px] md:text-[24px] heading-gradient text-center">
            features and benefits.
          </h2>

          <h3 className="heading-animate font-raleway font-semibold text-[30px] md:text-[48px] text-text-dark text-center">
            Our Products
          </h3>

          {/* Product #1 */}
          <ProductFeatureBlock
            badge="Badge"
            title="Automate claims processing with accurate document validation."
            image={Sidebanner1}
            features={[
              "Automate claims processing with accurate document validation.",
              "Automate claims processing with accurate document validation.",
              "Automate claims processing with accurate document validation.",
            ]}
            benefits={[
              "Save 30% time.",
              "Achieve 99% data accuracy.",
            ]}
          />

          {/* Product #2 (reversed layout) */}
          <ProductFeatureBlock
            badge="Badge"
            title="Automate claims processing with accurate document validation."
            image={Sidebanner2}
            reversed  
            features={[
              "Automate claims processing with accurate document validation.",
              "Automate claims processing with accurate document validation.",
              "Automate claims processing with accurate document validation.",
            ]}
            benefits={[
              "Save 30% time.",
              "Achieve 99% data accuracy.",
            ]}
          />

          {/* Product #3 (reversed layout) */}
          <ProductFeatureBlock
            badge="Badge"
            title="Automate claims processing with accurate document validation."
            image={Sidebanner3}  
            features={[
              "Automate claims processing with accurate document validation.",
              "Automate claims processing with accurate document validation.",
              "Automate claims processing with accurate document validation.",
            ]}
            benefits={[
              "Save 30% time.",
              "Achieve 99% data accuracy.",
            ]}
          />
        </div>
      </div>
    </section>
  );
}
