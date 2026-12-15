import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    isCorrespondingAuthor: z.boolean().optional(),
    venue: z.string(),
    type: z.enum(["Journal", "Conference", "Preprint", "Report"]),
    status: z.literal("Accepted").optional(),
    preprintUrl: z.string().url().optional(),
    pdfUrl: z.string().url().optional(),
    pdfVersion: z.enum(["Preprint", "Library copy", "Author manuscript", "Published version"]).optional(),
    codeUrl: z.string().url().optional(),
    codeLabel: z.string().optional(),
    doi: z.string().optional(),
    year: z.number().int(),
    citationYear: z.number().int().optional(),
    news: z.string().optional(),
    booktitle: z.string().optional(),
    volume: z.string().optional(),
    number: z.string().optional(),
    pages: z.string().optional(),
    articleNumber: z.string().optional(),
    date: z.string(),
    externalUrl: z.string().url().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }).refine(data => data.externalUrl !== undefined || data.status === "Accepted", {
    message: "An external URL is required unless the paper is awaiting publication.",
    path: ["externalUrl"],
  }),
});

export const collections = { publications };
