import { defineField, defineType } from "sanity";

export default defineType({
  name: "footer",
  title: "Footer",
  type: "document",
  icon: () => "🦶",
  fields: [
    defineField({ name: "description", title: "Brand Description", type: "text", rows: 3 }),
    defineField({ name: "tagline", title: "Brand Tagline", type: "string" }),
    defineField({
      name: "socials",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", title: "Platform Name" }),
            defineField({ name: "icon", type: "string", title: "Icon (emoji or text)" }),
            defineField({ name: "href", type: "url", title: "URL" }),
          ],
          preview: { select: { title: "label" } },
        },
      ],
    }),
    defineField({
      name: "columns",
      title: "Link Columns",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Column Title" }),
            defineField({
              name: "links",
              type: "array",
              title: "Links",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "label", type: "string", title: "Label" }),
                    defineField({ name: "href", type: "string", title: "URL or Anchor" }),
                  ],
                  preview: { select: { title: "label" } },
                },
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        },
      ],
    }),
    defineField({
      name: "legal",
      title: "Legal Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", title: "Label" }),
            defineField({ name: "href", type: "string", title: "URL" }),
          ],
          preview: { select: { title: "label" } },
        },
      ],
    }),
    defineField({ name: "copyright", title: "Copyright Text", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Footer Content" }) },
});
