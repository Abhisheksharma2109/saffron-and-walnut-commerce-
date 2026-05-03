import { defineField, defineType } from "sanity";

const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "image", type: "image" })
  ]
});

const heroModule = defineType({
  name: "heroModule",
  title: "Hero Module",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "heading", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "copy", type: "text", rows: 3 }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "primaryCta", type: "string" }),
    defineField({ name: "primaryHref", type: "string" })
  ]
});

const productStory = defineType({
  name: "productStory",
  title: "Product Story",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "productHandle", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "origin", type: "string" }),
    defineField({ name: "summary", type: "text", rows: 4 }),
    defineField({ name: "gallery", type: "array", of: [{ type: "image", options: { hotspot: true } }] }),
    defineField({ name: "benefits", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "seo", type: "seo" })
  ]
});

const landingPage = defineType({
  name: "landingPage",
  title: "Landing Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "hero", type: "heroModule" }),
    defineField({
      name: "sections",
      type: "array",
      of: [
        { type: "heroModule" },
        {
          type: "object",
          name: "textSection",
          fields: [
            defineField({ name: "eyebrow", type: "string" }),
            defineField({ name: "heading", type: "string" }),
            defineField({ name: "copy", type: "text", rows: 5 }),
            defineField({ name: "image", type: "image", options: { hotspot: true } })
          ]
        }
      ]
    }),
    defineField({ name: "seo", type: "seo" })
  ]
});

const corporateLeadContent = defineType({
  name: "corporateLeadContent",
  title: "Corporate Gifting Content",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "hero", type: "heroModule" }),
    defineField({ name: "services", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "testimonial", type: "text", rows: 3 }),
    defineField({ name: "seo", type: "seo" })
  ]
});

export const schemaTypes = [seo, heroModule, productStory, landingPage, corporateLeadContent];
