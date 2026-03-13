import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  icon: () => "⚙️",
  fields: [
    defineField({
      name: "siteName",
      title: "Site Name",
      type: "string",
      initialValue: "TruVis Tech",
    }),
    defineField({
      name: "siteUrl",
      title: "Site URL",
      type: "url",
    }),
    defineField({
      name: "seo",
      title: "Default SEO",
      type: "object",
      fields: [
        defineField({ name: "title", type: "string", title: "Meta Title" }),
        defineField({ name: "description", type: "text", title: "Meta Description", rows: 3 }),
        defineField({
          name: "ogImage",
          title: "Open Graph Image",
          type: "image",
          options: { hotspot: true },
        }),
      ],
    }),
    defineField({
      name: "googleAnalyticsId",
      title: "Google Analytics ID",
      type: "string",
      description: "e.g. G-XXXXXXXXXX",
    }),
    defineField({
      name: "gtmId",
      title: "Google Tag Manager ID",
      type: "string",
      description: "e.g. GTM-XXXXXXX",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
