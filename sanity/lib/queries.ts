import { sanityFetch } from "./client";

// ─── Homepage ────────────────────────────────────────────────────────────────
const homepageQuery = `*[_type == "homepage"][0]{
  announcementBar,
  hero {
    badge,
    headline,
    subheadline,
    primaryCta,
    secondaryCta,
    proofLabel,
    proofLogos,
    stats,
    services
  },
  trustStrip,
  about {
    eyebrow,
    headline,
    headlineMuted,
    quote,
    quoteAttr,
    paragraphs,
    chips,
    pillars
  },
  "services": *[_type == "service"] | order(orderRank) {
    number,
    icon,
    title,
    desc,
    stack
  },
  "industries": {
    "eyebrow": industries.eyebrow,
    "headline": industries.headline,
    "headlineMuted": industries.headlineMuted,
    "description": industries.description,
    "items": *[_type == "industry"] | order(orderRank) {
      icon,
      title,
      desc,
      list
    }
  },
  "process": {
    ...processSection,
    "steps": *[_type == "processStep"] | order(orderRank) {
      number,
      title,
      desc,
      outcome
    }
  },
  "testimonials": {
    ...testimonialsSection,
    "items": *[_type == "testimonial"] | order(orderRank) {
      featured,
      quote,
      initials,
      name,
      role
    }
  },
  whyTruvis,
  "offices": {
    ...officesSection,
    "items": *[_type == "office"] | order(orderRank) {
      flag,
      region,
      city,
      isHQ,
      address,
      coverage,
      services
    }
  },
  ctaBand,
  contact
}`;

// ─── Navigation ───────────────────────────────────────────────────────────────
const navigationQuery = `*[_type == "navigation"][0]{
  services[] { icon, label, desc, href },
  industries[] { icon, label, href },
  company[] { icon, label, desc, href },
  profileHref,
  consultationHref
}`;

// ─── Footer ───────────────────────────────────────────────────────────────────
const footerQuery = `*[_type == "footer"][0]{
  description,
  tagline,
  socials[] { label, icon, href },
  columns[] {
    title,
    links[] { label, href }
  },
  legal[] { label, href },
  copyright
}`;

// ─── Exports ──────────────────────────────────────────────────────────────────
export async function getHomepageData(locale: string) {
  try {
    return await sanityFetch<Record<string, unknown>>({ query: homepageQuery, params: { locale } });
  } catch {
    return null;
  }
}

export async function getNavigationData(locale: string) {
  try {
    return await sanityFetch<Record<string, unknown>>({ query: navigationQuery, params: { locale } });
  } catch {
    return null;
  }
}

export async function getFooterData(locale: string) {
  try {
    return await sanityFetch<Record<string, unknown>>({ query: footerQuery, params: { locale } });
  } catch {
    return null;
  }
}
