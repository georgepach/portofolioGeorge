import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// Drafts are shown (with a "Draft" badge) only in `npm run dev`, never in the production build.
			draft: z.boolean().default(false),
			// Hidden projects are never shown (dev or production). Set to false to bring one back.
			hidden: z.boolean().default(false),
			// internship = PT Siaga Abdi Utama, freelance = client work, academic/personal = university, org & side projects
			group: z.enum(['internship', 'freelance', 'academic', 'personal']).default('academic'),
			org: z.string().optional(),
			category: z.string(),
			summary: z.string(),
			year: z.string(),
			role: z.string(),
			tech: z.array(z.string()).default([]),
			links: z
				.array(z.object({ label: z.string(), url: z.string(), local: z.boolean().optional() }))
				.default([]),
			// Internal company systems: no public links/screenshots unless the company allows it.
			confidential: z.boolean().default(false),
			cover: image().optional(),
			gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
			order: z.number(),
		}),
});

export const collections = { projects };
