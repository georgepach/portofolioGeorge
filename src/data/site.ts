import iccsci from '../assets/certs/iccsi.png';
import basic from '../assets/certs/basic.png';
import beelingua from '../assets/certs/beelingua.jpg';
import dwdg from '../assets/certs/dwdg.jpg';
import bncc from '../assets/certs/bncc.jpg';

// Source of truth: CV_George_Binsar_M._T._Sitorus_2026.pdf
export const profile = {
	name: 'George Binsar M. T. Sitorus',
	shortName: 'George',
	role: 'Full-Stack Developer',
	location: 'Jakarta, Indonesia',
	status: 'Full-Stack Developer Intern @ PT Siaga Abdi Utama',
	tagline:
		'I map the problem before writing code — analyzing processes, writing PRDs, designing databases and APIs — then ship it to production.',
	description:
		'Portfolio of George Binsar M. T. Sitorus — full-stack developer and Computer Science student at BINUS University who analyzes processes, writes PRDs, designs databases and APIs, and ships them to production.',
	// Local copy of the CV, served from /public/files
	cv: 'files/CV-George-Binsar-MT-Sitorus-2026.pdf',
	email: 'georgebinsar45@gmail.com',
	phone: '+62 851-6316-2918',
	phoneHref: 'tel:+6285163162918',
	socials: [
		{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/georgebnsr', handle: 'georgebnsr' },
		{ label: 'GitHub', url: 'https://github.com/georgepach', handle: 'georgepach' },
		{ label: 'Instagram', url: 'https://www.instagram.com/georgebnsr/', handle: 'georgebnsr' },
	],
};

export const stats = [
	{ value: '10', label: 'products delivered · internship & freelance' },
	{ value: '3.52', label: 'GPA · Computer Science' },
];

export const about = [
	'Hi, I’m George — a full-stack developer and Computer Science student at Bina Nusantara University. I like to understand the problem before I write code: I analyze processes, write PRDs, and design the database and API first, then build and ship it to production.',
	'During my internship at PT Siaga Abdi Utama I delivered features across 8 internal products — from approval workflows and SSO to automated data pipelines — while running up to 4 projects in parallel. Outside of that I take on freelance work, leading projects from requirements to launch.',
];

export const focus = ['Requirements & PRDs', 'Database & API design', 'Full-stack web apps', 'Shipping to production'];

export type JourneyItem = {
	kind: 'Work' | 'Freelance' | 'Organization' | 'Achievement' | 'Education';
	title: string;
	org: string;
	date?: string;
	points?: string[];
	cert?: ImageMetadata;
};

export const journey: JourneyItem[] = [
	{
		kind: 'Work',
		title: 'Full-Stack Developer Intern',
		org: 'PT Siaga Abdi Utama · Jakarta',
		date: 'Feb 2026 – Jan 2027',
		points: [
			'Digital & Technology team of a business service provider (consultancy, managed services).',
			'Delivered features across 8 internal products — approval workflows, company SSO, travel booking, automated data pipelines.',
		],
	},
	{
		kind: 'Freelance',
		title: 'Freelance Developer',
		org: 'Self-employed · Remote',
		points: [
			'CheckQ — Tech Lead & full-stack developer for a fire extinguisher inspection system.',
			'Root N Rise Cabin — company profile website for a villa in Bali.',
		],
	},
	{
		kind: 'Achievement',
		title: 'Author & Presenter — ICCSCI 2025',
		org: '10th Int’l Conference on Computer Science & Computational Intelligence',
		date: 'Aug 2025',
		points: ['Paper: “Bridging the Gap: A Comparative Evaluation of Agile, Waterfall, and Hybrid Methodologies in Modern Software Project.”'],
		cert: iccsci,
	},
	{
		kind: 'Organization',
		title: 'Project Support',
		org: 'Do Well Do Good Future Leaders — BINUS Chapter',
		date: 'May 2025 – Aug 2025',
		points: ['Broke down LindungiHutan’s marketing challenges with an Issue Tree and co-built the strategic roadmap with the client.'],
		cert: dwdg,
	},
	{
		kind: 'Organization',
		title: 'BeeLingua Mentor',
		org: 'BINUS University',
		date: 'Apr 2025 – Dec 2025',
		points: ['Selected as 1 of 50 mentors from hundreds of applicants; guided 50–60 peers through one-on-one tutoring and group discussions.'],
		cert: beelingua,
	},
	{
		kind: 'Achievement',
		title: 'Finalist — UI/UX Competition',
		org: 'Business and System Innovation Challenge (BASIC) 2024',
		date: 'Jan 2024',
		points: ['Led Team “Joy”, overseeing design and user flow for a user-centered, functional solution.'],
		cert: basic,
	},
	{
		kind: 'Organization',
		title: 'Staff of Media Partner — BTT 1',
		org: 'Bina Nusantara Computer Club (BNCC)',
		date: 'Dec 2023 – Jan 2024',
		points: ['Secured 17 strategic partnerships by identifying collaborators, reaching out to stakeholders, and negotiating agreements.'],
		cert: bncc,
	},
	{
		kind: 'Education',
		title: 'Bachelor of Computer Science — GPA 3.52 / 4.00',
		org: 'Bina Nusantara University, Jakarta',
		date: 'Aug 2023 – Present',
		points: ['Coursework: Software Engineering, Agile Development, Code Reengineering.'],
	},
];

export const skills = [
	{ group: 'Analysis & Design', items: ['Requirements Analysis', 'PRD & Technical Writing', 'Workflow Mapping', 'ERD Design', 'API Design', 'Figma'] },
	{ group: 'Programming', items: ['JavaScript', 'TypeScript', 'Go', 'Python', 'PHP', 'SQL', 'Java', 'C#', 'HTML', 'CSS'] },
	{ group: 'Frameworks & Data', items: ['React', 'Next.js', 'Express', 'Fastify', 'Echo', 'Laravel', 'MySQL', 'PostgreSQL'] },
	{ group: 'Tools & DevOps', items: ['Docker', 'Git', 'GitHub', 'GitLab', 'PM2', 'Confluence', 'Jira', 'Notion'] },
	{ group: 'AI Tooling', items: ['Claude Code', 'OpenCode', 'Multi-provider LLM gateway (9Router, OpenAI-compatible APIs)'] },
	{ group: 'Soft Skills', items: ['Agile', 'Analytical Thinking', 'Problem-Solving', 'Collaboration', 'Adaptability', 'Leadership', 'Mentorship'] },
];
