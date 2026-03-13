import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export default defineType({
  name: "service",
  title: "Service",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "service" }),
    defineField({ name: "number", title: "Display Number (e.g. 01)", type: "string" }),
    defineField({ name: "icon", title: "Emoji Icon", type: "string" }),
    defineField({ name: "title", title: "Service Title", type: "string" }),
    defineField({
      name: "desc",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "stack",
      title: "Tech Stack Tags",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "icon" },
    prepare: ({ title, subtitle }) => ({ title, subtitle }),
  },
});
