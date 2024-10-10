import { useMediaQuery } from 'react-responsive';

const BREAKPOINTS = {
  xs: { max: 575 },
  sm: { min: 576},
  md: { min: 768},
  lg: { min: 992},
  xl: { min: 1200},
  xxl: { min: 1600 },
};

export const useResponsive = () => {
  const matches = {
    xs: useMediaQuery({ maxWidth: BREAKPOINTS.xs.max }),
    sm: useMediaQuery({ minWidth: BREAKPOINTS.sm.min}),
    md: useMediaQuery({ minWidth: BREAKPOINTS.md.min}),
    lg: useMediaQuery({ minWidth: BREAKPOINTS.lg.min}),
    xl: useMediaQuery({ minWidth: BREAKPOINTS.xl.min}),
    xxl: useMediaQuery({ minWidth: BREAKPOINTS.xxl.min }),
    max_xs: useMediaQuery({ maxWidth: BREAKPOINTS.xs.max }),
    max_sm: useMediaQuery({ maxWidth: BREAKPOINTS.sm.min }),
    max_md: useMediaQuery({ maxWidth: BREAKPOINTS.md.min }),
    max_lg: useMediaQuery({ maxWidth: BREAKPOINTS.lg.min }),
    max_xl: useMediaQuery({ maxWidth: BREAKPOINTS.xl.min }),
  };

  return matches;
};