export interface WorkItem {
	number: string;
	title: string;
	description: string;
	visual: string;
}

export interface ExperienceItem {
	period: string;
	role: string;
	detail: string;
}

export interface SkillGroup {
	category: string;
	items: string[];
}

export interface HeroAction {
	label: string;
	href: string | null;
	variant: 'primary' | 'secondary' | 'text';
	icon?: string;
}

export interface HeroContent {
	name: string;
	fullName: string;
	role: string;
	location: string;
	introduction: string;
	actions: HeroAction[];
}

export const hero: HeroContent = {
	name: 'Nuni',
	fullName: 'Anucha Mongchoei',
	role: 'Animator · Motion Designer · Video Editor',
	location: 'Chiang Mai, Thailand · Open to remote work',
	introduction:
		'I create animation, motion graphics and visual content for brands, architecture and digital media — from concept development to final post-production.',
	actions: [
		{ label: 'View Selected Works', href: '#work', variant: 'primary' },
		{ label: 'Watch Showreel', href: '#showreel', variant: 'secondary' },
		{ label: 'Download Resume', href: null, variant: 'text', icon: '↘' },
	],
};

export const works: WorkItem[] = [
	{
		number: '01',
		title: 'Animation',
		description: 'Project thumbnail and case study details coming soon.',
		visual: 'frames',
	},
	{
		number: '02',
		title: 'Motion Graphics',
		description: 'Project thumbnail and case study details coming soon.',
		visual: 'orbit',
	},
	{
		number: '03',
		title: 'Video Editing',
		description: 'Project thumbnail and case study details coming soon.',
		visual: 'timeline',
	},
	{
		number: '04',
		title: 'Architectural Media',
		description: 'Project thumbnail and case study details coming soon.',
		visual: 'structure',
	},
	{
		number: '05',
		title: 'Commercial Content',
		description: 'Project thumbnail and case study details coming soon.',
		visual: 'spotlight',
	},
	{
		number: '06',
		title: 'AI-assisted Production',
		description: 'Project thumbnail and case study details coming soon.',
		visual: 'signal',
	},
];

export const experience: ExperienceItem[] = [
	{
		period: 'YEAR — YEAR',
		role: 'ROLE / STUDIO / PROJECT — PLACEHOLDER',
		detail: 'Replace this entry with verified responsibilities and outcomes.',
	},
	{
		period: 'YEAR — YEAR',
		role: 'ROLE / STUDIO / PROJECT — PLACEHOLDER',
		detail: 'Replace this entry with verified responsibilities and outcomes.',
	},
	{
		period: 'YEAR — YEAR',
		role: 'ROLE / STUDIO / PROJECT — PLACEHOLDER',
		detail: 'Replace this entry with verified responsibilities and outcomes.',
	},
];

export const skillGroups: SkillGroup[] = [
	{
		category: 'Creative',
		items: ['Animation', 'Motion Design', 'Visual Storytelling', 'Creative Direction'],
	},
	{
		category: 'Post-Production',
		items: ['Video Editing', 'Compositing', 'Colour Workflow', 'Delivery & Versioning'],
	},
	{
		category: 'Software',
		items: ['Software list', 'Tools & plugins', 'Technical proficiency', 'To be confirmed'],
	},
	{
		category: 'AI Production',
		items: ['Ideation', 'Pre-visualisation', 'Asset Exploration', 'Workflow Assistance'],
	},
];
