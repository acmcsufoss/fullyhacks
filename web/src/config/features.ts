export const features = {
  fullWebsite: import.meta.env.VITE_SITE_MODE === "full",
} as const;
