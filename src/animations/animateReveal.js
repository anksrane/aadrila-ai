import { gsap } from "../lib/gsap";

export const animateReveal = ({
  targets,
  trigger,
  from = {},
  to = {},
  start = "top 80%",
  end,
  toggleActions,
  scrub,
}) => {
  const scrollTrigger = {
    trigger,
    start,
  };

  if (end) {
    scrollTrigger.end = end;
  }

  if (toggleActions) {
    scrollTrigger.toggleActions = toggleActions;
  }

  if (scrub !== undefined) {
    scrollTrigger.scrub = scrub;
  }

  return gsap.fromTo(
    targets,
    {
      opacity: 0,
      ...from,
    },
    {
      opacity: 1,
      ...to,
      scrollTrigger,
    }
  );
};