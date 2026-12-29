import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: "en",
  name: "Bluebonnet Strength & Conditioning",
  tagline: "Small classes. Every rep coached.",
  description: "Independent strength and conditioning gym in North Austin. Small group strength classes capped at eight, a four-week beginner program, open gym, personal training and nutrition coaching.",
  url: "https://example.com",
  businessType: "gym",
  look: "sport",
  lookPalette: false,
  logo: { src: "", alt: "" },
  contact: {
    phone: "(512) 555-0147",
    email: "hello@example.com",
    address: {
      street: "",
      city: "Austin",
      state: "TX",
      zip: "78757",
      country: "US",
    },
  },
  social: {
  },
  hours: [
    { id: "weekdays", days: ["mo", "tu", "we", "th", "fr"], opens: "05:30", closes: "20:30", closed: false, label: "" },
    { id: "saturday", days: ["sa"], opens: "07:00", closes: "12:00", closed: false, label: "" },
    { id: "sunday", days: ["su"], opens: "", closes: "", closed: true, label: "" },
  ],
  serviceArea: {
    places: [
      { id: "austin", name: "Austin", kind: "city" },
      { id: "travis-county", name: "Travis County", kind: "county" },
      { id: "78757", name: "78757", kind: "zip" },
      { id: "78756", name: "78756", kind: "zip" },
      { id: "78731", name: "78731", kind: "zip" },
    ],
  },
  services: [
    { id: "foundations", name: "Foundations", description: "A four-week beginner on-ramp of eight coached sessions in groups of four or fewer, so you learn the main lifts before joining classes." },
    { id: "small-group-strength", name: "Small group strength classes", description: "Hour-long coached strength classes of up to eight people, with early morning, lunchtime and evening times." },
    { id: "open-gym", name: "Open gym", description: "Train your own program in a fully equipped gym, with a coach on the floor to spot and answer questions." },
    { id: "personal-training", name: "Personal training", description: "One-on-one sessions built around your goals, schedule and training history." },
    { id: "nutrition-coaching", name: "Nutrition coaching", description: "A monthly sit-down and weekly written check-ins that build simple eating habits around food you already like." },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [{ id: "links", heading: "Quick links", links: [{ label: "Privacy policy", href: "/privacy" }] }],
  footer: { contactHeading: "Contact", hoursHeading: "Hours", legal: "" },
};

export const { navigation } = siteConfig;
export default siteConfig;
