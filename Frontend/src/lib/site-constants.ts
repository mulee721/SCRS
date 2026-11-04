/**
 * Site-wide constants for the public pages.
 * Edit here — every component reads from this file.
 */

/** Stats strip shown at the bottom of the hero section. */
export const SITE_STATS = [
  { value: "10,000+", label: "Students" },
  { value: "500+",    label: "Courses"  },
  { value: "99.9%",   label: "Uptime"   },
] as const;

/** Social-proof line under the hero CTAs. */
export const SOCIAL_PROOF = {
  count: "3,000+",
  text: "Trusted by 3,000+ students",
  avatarCount: 4,
} as const;

/** Feature checklist shown in the hero and auth branded panels. */
export const HERO_CHECKLIST = [
  "Real-time conflict detection",
  "Role-based access",
  "Credit-limit enforcement",
  "Live grade tracking",
] as const;

/** Social media URLs — change in one place, updates everywhere. */
export const SOCIAL_LINKS = {
  linkedin:  "https://www.linkedin.com/in/mulee217",
  github:    "https://github.com/mulee721",
  twitter:   "https://x.com/DabaMuluge21496",
  instagram: "https://www.instagram.com/mulee_19/",
} as const;

/** Contact details shown in the footer and Contact section. */
export const CONTACT_INFO = {
  email:       "registrar@scrs.edu",
  location:    "Jimma University, Jimma, Ethiopia",
  officeHours: "Mon – Fri, 8 am – 5 pm EAT",
} as const;

/** Backend API base URL (read from env, fallback to localhost). */
export const API_BASE =
  typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_API_URL
    ? (import.meta as any).env.VITE_API_URL
    : "http://localhost:3000/api/v1";
