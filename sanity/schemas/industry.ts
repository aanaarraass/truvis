import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export default defineType({
  name: "industry",
  title: "Industry",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "industry" }),
    defineField({ name: "icon", title: "Emoji Icon", type: "string" }),
    defineField({ name: "title", title: "Industry Title", type: "string" }),
    defineField({ name: "desc", title: "Short Description", type: "text", rows: 2 }),
    defineField({
      name: "list",
      title: "Capability List",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "icon" },
    prepare: ({ title, subtitle }) => ({ title, subtitle }),
  },
});
