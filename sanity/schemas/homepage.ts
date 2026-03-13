import { defineField, defineType } from "sanity";

const ctaFields = [
  defineField({ name: "text", title: "Button Text", type: "string" }),
  defineField({ name: "href", title: "Link / Anchor", type: "string" }),
];

export default defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  icon: () => "🏠",
  groups: [
    { name: "announce", title: "Announcement Bar" },
    { name: "hero", title: "Hero" },
    { name: "trust", title: "Trust Strip" },
    { name: "about", title: "About" },
    { name: "industries", title: "Industries Section" },
    { name: "process", title: "Process Section" },
    { name: "testimonials", title: "Testimonials Section" },
    { name: "why", title: "Why TruVis" },
    { name: "offices", title: "Offices Section" },
    { name: "cta", title: "CTA Band" },
    { name: "contact", title: "Contact Section" },
  ],
  fields: [
    // ─── Announcement Bar ─────────────────────────────────────
    defineField({
      name: "announcementBar",
      title: "Announcement Bar",
      type: "object",
      group: "announce",
      fields: [
        defineField({ name: "text", type: "string", title: "Text" }),
        defineField({ name: "highlight", type: "string", title: "Bold Highlight" }),
        defineField({ name: "ctaText", type: "string", title: "CTA Text" }),
        defineField({ name: "ctaHref", type: "string", title: "CTA Link" }),
      ],
    }),

    // ─── Hero ─────────────────────────────────────────────────
    defineField({
      name: "hero",
      title: "Hero Section",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "badge", type: "string", title: "Badge Text" }),
        defineField({
          name: "headline",
          type: "array",
          title: "Headline Lines (3 lines)",
          of: [{ type: "string" }],
        }),
        defineField({ name: "subheadline", type: "text", title: "Sub-headline", rows: 3 }),
        defineField({
          name: "primaryCta",
          type: "object",
          title: "Primary CTA",
          fields: ctaFields,
        }),
        defineField({
          name: "secondaryCta",
          type: "object",
          title: "Secondary CTA",
          fields: ctaFields,
        }),
        defineField({ name: "proofLabel", type: "string", title: "Trust Proof Label" }),
        defineField({
          name: "proofLogos",
          type: "array",
          title: "Trust Logos (text only)",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "stats",
          type: "array",
          title: "Stats Cards",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "number", type: "string", title: "Number" }),
                defineField({ name: "suffix", type: "string", title: "Suffix (e.g. +, %, °)" }),
                defineField({ name: "label", type: "string", title: "Label" }),
              ],
            },
          ],
        }),
        defineField({
          name: "services",
          type: "array",
          title: "Services List (card display)",
          of: [{ type: "string" }],
        }),
      ],
    }),

    // ─── Trust Strip ─────────────────────────────────────────
    defineField({
      name: "trustStrip",
      title: "Trust Strip",
      type: "object",
      group: "trust",
      fields: [
        defineField({ name: "label", type: "string", title: "Label" }),
        defineField({
          name: "logos",
          type: "array",
          title: "Partner Logos (text)",
          of: [{ type: "string" }],
        }),
      ],
    }),

    // ─── About ───────────────────────────────────────────────
    defineField({
      name: "about",
      title: "About Section",
      type: "object",
      group: "about",
      fields: [
        defineField({ name: "eyebrow", type: "string", title: "Eyebrow Label" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "headlineMuted", type: "string", title: "Muted Headline Line" }),
        defineField({ name: "quote", type: "text", title: "Quote", rows: 2 }),
        defineField({ name: "quoteAttr", type: "string", title: "Quote Attribution" }),
        defineField({
          name: "paragraphs",
          type: "array",
          title: "Body Paragraphs (supports <strong> HTML)",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "chips",
          type: "array",
          title: "Attribute Chips",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "pillars",
          type: "array",
          title: "Pillar Items",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "icon", type: "string", title: "Emoji Icon" }),
                defineField({ name: "title", type: "string", title: "Title" }),
                defineField({ name: "desc", type: "text", title: "Description", rows: 2 }),
              ],
              preview: { select: { title: "title", subtitle: "icon" } },
            },
          ],
        }),
      ],
    }),

    // ─── Industries Section Header ────────────────────────────
    defineField({
      name: "industries",
      title: "Industries Section Header",
      type: "object",
      group: "industries",
      fields: [
        defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "headlineMuted", type: "string", title: "Muted Headline" }),
        defineField({ name: "description", type: "text", title: "Description", rows: 3 }),
      ],
    }),

    // ─── Process Section ─────────────────────────────────────
    defineField({
      name: "processSection",
      title: "Process Section Header",
      type: "object",
      group: "process",
      fields: [
        defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "headlineMuted", type: "string", title: "Muted Headline" }),
        defineField({ name: "description", type: "text", title: "Description", rows: 3 }),
        defineField({
          name: "cta",
          type: "object",
          title: "CTA Button",
          fields: ctaFields,
        }),
      ],
    }),

    // ─── Testimonials Section ────────────────────────────────
    defineField({
      name: "testimonialsSection",
      title: "Testimonials Section Header",
      type: "object",
      group: "testimonials",
      fields: [
        defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "headlineMuted", type: "string", title: "Muted Headline" }),
        defineField({ name: "description", type: "text", title: "Description", rows: 3 }),
      ],
    }),

    // ─── Why TruVis ──────────────────────────────────────────
    defineField({
      name: "whyTruvis",
      title: "Why TruVis Section",
      type: "object",
      group: "why",
      fields: [
        defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "headlineMuted", type: "string", title: "Muted Headline" }),
        defineField({ name: "description", type: "text", title: "Description", rows: 3 }),
        defineField({
          name: "items",
          type: "array",
          title: "Value Items",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "icon", type: "string", title: "Emoji" }),
                defineField({ name: "title", type: "string", title: "Title" }),
                defineField({ name: "desc", type: "text", title: "Description", rows: 2 }),
              ],
              preview: { select: { title: "title", subtitle: "icon" } },
            },
          ],
        }),
        defineField({
          name: "panel",
          type: "object",
          title: "Metric Panel",
          fields: [
            defineField({ name: "metric", type: "string", title: "Metric Number" }),
            defineField({ name: "metricSuffix", type: "string", title: "Suffix" }),
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "body", type: "text", title: "Body Text", rows: 3 }),
            defineField({
              name: "checks",
              type: "array",
              title: "Check Items",
              of: [{ type: "string" }],
            }),
            defineField({
              name: "certs",
              type: "array",
              title: "Certification Tags",
              of: [{ type: "string" }],
            }),
          ],
        }),
      ],
    }),

    // ─── Offices Section ─────────────────────────────────────
    defineField({
      name: "officesSection",
      title: "Offices Section Header",
      type: "object",
      group: "offices",
      fields: [
        defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "headlineMuted", type: "string", title: "Muted Headline" }),
        defineField({ name: "description", type: "text", title: "Description", rows: 3 }),
      ],
    }),

    // ─── CTA Band ────────────────────────────────────────────
    defineField({
      name: "ctaBand",
      title: "CTA Band",
      type: "object",
      group: "cta",
      fields: [
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "subheadline", type: "string", title: "Sub-headline" }),
        defineField({
          name: "primaryCta",
          type: "object",
          title: "Primary CTA",
          fields: ctaFields,
        }),
        defineField({
          name: "secondaryCta",
          type: "object",
          title: "Secondary CTA",
          fields: ctaFields,
        }),
      ],
    }),

    // ─── Contact Section ─────────────────────────────────────
    defineField({
      name: "contact",
      title: "Contact Section",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "eyebrow", type: "string", title: "Eyebrow" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({ name: "description", type: "text", title: "Description", rows: 3 }),
        defineField({
          name: "regions",
          type: "array",
          title: "Region Options",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "services",
          type: "array",
          title: "Service Options",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "contactDetails",
          type: "object",
          title: "Contact Details",
          fields: [
            defineField({ name: "email", type: "string", title: "Email" }),
            defineField({ name: "phone", type: "string", title: "Phone / WhatsApp" }),
            defineField({ name: "responseTime", type: "string", title: "Response Time" }),
          ],
        }),
        defineField({
          name: "offices",
          type: "array",
          title: "Office Rows",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "flag", type: "string", title: "Flag Emoji" }),
                defineField({ name: "region", type: "string", title: "Region Name" }),
                defineField({ name: "detail", type: "string", title: "City + Country" }),
              ],
            },
          ],
        }),
        defineField({
          name: "quickActions",
          type: "array",
          title: "Quick Actions",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "icon", type: "string", title: "Icon Emoji" }),
                defineField({ name: "label", type: "string", title: "Label" }),
                defineField({ name: "href", type: "string", title: "Link" }),
              ],
            },
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Homepage Content" }),
  },
});
