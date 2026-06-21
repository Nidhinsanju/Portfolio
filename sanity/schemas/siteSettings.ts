import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "heroName", title: "Hero Name", type: "string" }),
    defineField({ name: "heroTagline", title: "Tagline (below name)", type: "string" }),
    defineField({ name: "heroSubtitle", title: "Hero Subtitle", type: "text", rows: 2 }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "value", type: "string", title: "Value (e.g. 2+)" }),
            defineField({ name: "label", type: "string", title: "Label (e.g. Years Experience)" }),
          ],
        },
      ],
    }),
    defineField({ name: "resumeUrl", title: "Resume URL", type: "url" }),
    defineField({
      name: "socialLinks",
      title: "Social / Contact Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "platform", type: "string", title: "Platform (e.g. GitHub)" }),
            defineField({ name: "value", type: "string", title: "Display Value" }),
            defineField({ name: "href", type: "url", title: "URL" }),
            defineField({ name: "color", type: "string", title: "Tailwind color class (e.g. text-neon-cyan)" }),
          ],
        },
      ],
    }),
  ],
});
