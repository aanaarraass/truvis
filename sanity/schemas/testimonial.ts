import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "testimonial" }),
    defineField({
      name: "featured",
      title: "Featured (dark card style)",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "quote", title: "Quote Text", type: "text", rows: 4 }),
    defineField({ name: "initials", title: "Initials (e.g. AR)", type: "string" }),
    defineField({ name: "name", title: "Client Name", type: "string" }),
    defineField({ name: "role", title: "Role & Company", type: "string" }),
    defineField({
      name: "avatar",
      title: "Avatar Image (optional)",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
    prepare: ({ title, subtitle }) => ({ title, subtitle }),
  },
});
