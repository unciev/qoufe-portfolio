export type DeviceType = "mobile" | "tablet" | "desktop";

export interface BreakPoints {
  mobileMax: number;
  tabletMax: number;
}

const DEFAULT_BREAKPOINTS: BreakPoints = {
  mobileMax: 48,
  tabletMax: 64,
};

export const getDeviceType = (
  width: number,
  breakpoints: BreakPoints = DEFAULT_BREAKPOINTS,
) => {
  const { mobileMax, tabletMax } = breakpoints;

  if (width <= (mobileMax * 16)) return "mobile";
  if (width <= (tabletMax * 16)) return "tablet";

  return "desktop";
};

export const getWindowWidth = (): number => {
  if (typeof window === "undefined") return 0;
  return window.innerWidth;
};

export const checkDevice = (
  breakpoints: BreakPoints = DEFAULT_BREAKPOINTS,
): DeviceType => {
  const width = getWindowWidth();

  if (width === 0) return "desktop";

  return getDeviceType(width, breakpoints);
};

export const isMobile = (breakpoints?: BreakPoints): boolean => {
  return checkDevice(breakpoints) === "mobile";
};

export const isTablet = (breakpoints?: BreakPoints): boolean => {
  return checkDevice(breakpoints) === "tablet";
};

export const isDesktop = (breakpoints?: BreakPoints): boolean => {
  return checkDevice(breakpoints) === "desktop";
};

export const subscribeToDeviceChange = (
  callback: (device: DeviceType) => void,
  breakpoints: BreakPoints = DEFAULT_BREAKPOINTS,
): (() => void) => {
  if (typeof window === "undefined") return () => {};

  const handleResize = () => {
    const device = getDeviceType(window.innerWidth, breakpoints);
    callback(device);
  };

  handleResize();

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
};
