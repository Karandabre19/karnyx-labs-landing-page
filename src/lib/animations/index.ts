export const easeOut = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const viewportOnce = {
  once: true,
  margin: "0px 0px -80px 0px",
};
