import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects in display order. Drafts are included only in `npm run dev`. */
export async function getProjects(): Promise<Project[]> {
	const all = await getCollection('projects', (p) => !p.data.hidden && (import.meta.env.DEV || !p.data.draft));
	return all.sort((a, b) => a.data.order - b.data.order);
}

export const projectSections = [
	{ id: 'internship', title: 'Internship', subtitle: 'PT Siaga Abdi Utama · Full-Stack Developer Intern', groups: ['internship'] },
	{ id: 'freelance', title: 'Freelance', subtitle: 'Client work, from requirements to launch', groups: ['freelance'] },
	{ id: 'academic', title: 'University & personal', subtitle: 'Course projects, organizations and side projects', groups: ['academic', 'personal'] },
] as const;
