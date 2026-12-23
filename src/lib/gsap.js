import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

if (!isRegistered) {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
  isRegistered = true;
}

export { gsap, ScrollTrigger, useGSAP };
