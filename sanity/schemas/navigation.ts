import { defineField, defineType } from "sanity";

const navLinkFields = [
  defineField({ name: "icon", title: "Icon Emoji", type: "string" }),
  defineField({ name: "label", title: "Label", type: "string" }),
  defineField({ name: "desc", title: "Description (optional)", type: "string" }),
  defineField({ name: "href", title: "Link / Anchor", type: "string" }),
];

export default defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  icon: () => "🧭",
  fields: [
    defineField({
      name: "services",
      title: "Services Dropdown Items",
      type: "array",
      of: [{ type: "object", fields: navLinkFields, preview: { select: { title: "label", subtitle: "icon" } } }],
    }),
    defineField({
      name: "industries",
      title: "Industries Dropdown Items",
      type: "array",
      of: [{ type: "object", fields: navLinkFields, preview: { select: { title: "label", subtitle: "icon" } } }],
    }),
    defineField({
      name: "company",
      title: "Company Dropdown Items",
      type: "array",
      of: [{ type: "object", fields: navLinkFields, preview: { select: { title: "label", subtitle: "icon" } } }],
    }),
    defineField({ name: "profileHref", title: "Company Profile Link", type: "string" }),
    defineField({ name: "consultationHref", title: "Consultation CTA Link", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Navigation" }) },
});
