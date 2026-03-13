import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import schemas from "./sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  title: "TruVis Tech CMS",
  schema: { types: schemas },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("TruVis Tech")
          .items([
            S.listItem()
              .title("Site Settings")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.listItem()
              .title("Homepage")
              .id("homepage")
              .child(S.document().schemaType("homepage").documentId("homepage")),
            S.listItem()
              .title("Navigation")
              .id("navigation")
              .child(S.document().schemaType("navigation").documentId("navigation")),
            S.listItem()
              .title("Footer")
              .id("footer")
              .child(S.document().schemaType("footer").documentId("footer")),
            S.divider(),
            S.documentTypeListItem("service").title("Services"),
            S.documentTypeListItem("industry").title("Industries"),
            S.documentTypeListItem("testimonial").title("Testimonials"),
            S.documentTypeListItem("office").title("Global Offices"),
            S.documentTypeListItem("processStep").title("Process Steps"),
          ]),
    }),
    visionTool(),
  ],
});
