import { defineField, defineType } from "sanity";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export default defineType({
  name: "processStep",
  title: "Process Step",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "processStep" }),
    defineField({ name: "number", title: "Step Number (e.g. 01)", type: "string" }),
    defineField({ name: "title", title: "Step Title", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "outcome", title: "Outcome Label", type: "string" }),
  ],
  preview: {
    select: { title: "title", subtitle: "number" },
    prepare: ({ title, subtitle }) => ({ title: `${subtitle}. ${title}` }),
  },
});
