import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.mdoc',
    base: './src/content/projects',
  }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string().optional(),
    featuredImage: z.string().optional(),
    publishedAt: z.coerce.date().optional(),
    attachments: z.array(z.string()).optional(),
    password: z.string().optional(),
  }),
});

const profile = defineCollection({
  loader: glob({
    pattern: '*.mdoc',
    base: './src/content/profile',
  }),
  schema: z.object({
    name: z.string().optional(),
    title: z.string().optional(),
    avatar: z.string().optional(),
    email: z.string().optional(),
    whatsapp: z.string().optional(),
    linkedin: z.string().optional().or(z.literal('')),
    github: z.string().optional().or(z.literal('')),
    resumeUrl: z.string().optional(),
    workHistory: z
      .array(
        z.object({
          role: z.string(),
          period: z.string(),
          company: z.string(),
          companyUrl: z.string().optional(),
          description: z.string().optional(),
          companyLogo: z.string().optional(),
          iconColor: z.string().optional(),
        })
      )
      .optional(),
  }),
});

export const collections = {
  projects,
  profile,
};
