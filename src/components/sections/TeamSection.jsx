import { useRef } from "react";

import { useGSAP } from "../../lib/gsap";
import { headingAnimation } from "../../animations/index";

import React from 'react';
import TeamCarousel from '../layout/TeamCarousel';
import {TeamMem1, TeamMem2, TeamMem3} from '../../assets/index';

function TeamSection() {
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

  const teamMembers = [
    { id: 1, name: "MANSI SHUKLA", designation: "CEO FutureSphere", para: "For this time-constrained generation in a NOW economy, we would want to play our parts.", img: TeamMem1, },
    { id: 2, name: "MANSI SHUKLA", designation: "CEO FutureSphere", para: "For this time-constrained generation in a NOW economy, we would want to play our parts.", img: TeamMem2, },
    { id: 3, name: "MANSI SHUKLA", designation: "CEO FutureSphere", para: "For this time-constrained generation in a NOW economy, we would want to play our parts.", img: TeamMem3, },
    { id: 4, name: "MANSI SHUKLA", designation: "CEO FutureSphere", para: "For this time-constrained generation in a NOW economy, we would want to play our parts.", img: TeamMem1, },
    { id: 5, name: "MANSI SHUKLA", designation: "CEO FutureSphere", para: "For this time-constrained generation in a NOW economy, we would want to play our parts.", img: TeamMem2, },
    { id: 6, name: "MANSI SHUKLA", designation: "CEO FutureSphere", para: "For this time-constrained generation in a NOW economy, we would want to play our parts.", img: TeamMem3, },
  ];    
  return (
    <section
      id="teamMembers"
      ref={sectionRef}
      className="w-full flex justify-center py-8 md:py-24 scroll-mt-[88px]"
    >
      <div ref={headingRef} className="w-full px-4">
        <div className="mx-auto">
          <h3 className="heading-animate font-raleway font-semibold text-[30px] md:text-[48px] text-text-dark text-center">
            Our Products
          </h3>          
          {/* Section Heading */}
          <h2 className="heading-animate font-manrope font-bold text-[20px] md:text-[24px] heading-gradient text-center">
            features and benefits.
          </h2>

            <TeamCarousel teamMembers={teamMembers}/>
        </div>
      </div>
    </section>    
  )
}

export default TeamSection
