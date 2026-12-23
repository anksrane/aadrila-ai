import { animateReveal } from "./animateReveal";

export const headingAnimation = (
  elements,
  trigger
) => {
  return animateReveal({
    targets: elements,
    trigger,
    from: { y: 60 },
    to: {
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.2,
    },
    start: "top 70%",
    toggleActions: "play none none none",
  });
};