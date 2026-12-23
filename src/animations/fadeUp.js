import { animateReveal } from "./animateReveal";

export const fadeUp = ({
  elements,
  trigger,
  y = 80,
  duration = 1,
  stagger = 0,
  start = "top 80%",
}) => {
  return animateReveal({
    targets: elements,
    trigger,
    from: { y },
    to: {
      y: 0,
      duration,
      stagger,
      ease: "power3.out",
    },
    start,
  });
};