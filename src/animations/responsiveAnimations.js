export const addResponsiveAnimations = (
  matchMedia,
  {
    desktop,
    mobile,
    desktopQuery = "(min-width: 768px)",
    mobileQuery = "(max-width: 767px)",
  }
) => {
  if (desktop) {
    matchMedia.add(desktopQuery, desktop);
  }

  if (mobile) {
    matchMedia.add(mobileQuery, mobile);
  }
};
