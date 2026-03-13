import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export default defineType({
  name: "office",
  title: "Global Office",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "office" }),
    defineField({ name: "flag", title: "Flag Emoji", type: "string" }),
    defineField({ name: "region", title: "Region Label (e.g. GCC Headquarters)", type: "string" }),
    defineField({ name: "city", title: "City", type: "string" }),
    defineField({
      name: "isHQ",
      title: "Is Global HQ?",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "address", title: "Address (use \\n for line break)", type: "text", rows: 2 }),
    defineField({ name: "coverage", title: "Coverage Region", type: "string" }),
    defineField({
      name: "services",
      title: "Service Tags",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "mapEmbed",
      title: "Google Maps Embed URL (optional)",
      type: "url",
    }),
  ],
  preview: {
    select: { title: "city", subtitle: "region", media: "flag" },
    prepare: ({ title, subtitle }) => ({ title, subtitle }),
  },
});
