import React from 'react';
import { IoConstructSharp } from "react-icons/io5";
import {abstarctBg} from "../assets/index";

function ContactUs() {
  return (
    <section
      id="Industries"
      className="relative w-full flex justify-center items-center min-h-[100vh] md:min-h-[clamp(650px,100vh,900px)]"
    >
      {/* Background */}
      <img
        src={abstarctBg}
        alt="abstract background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* Outer container */}
      <div className="w-full px-4">
        <h2 className="heading-gradient text-[28px] md:text-[48px] font-bold font-raleway flex justify-center gap-4">
           <IoConstructSharp /> Website Under Construction
        </h2>        
      </div>
    </section>
  )
}

export default ContactUs
