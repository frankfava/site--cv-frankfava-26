/**
 * The areas the skills list is grouped by. A recruiter hiring for one area
 * should be able to go straight to it and judge the fit from what is there,
 * so each intro says plainly where the depth stops.
 */

export interface SkillArea {
	key: string;
	label: string;
	icon: string;
	intro: string;
}

export const SKILL_AREAS = [
	{
		key: "ai",
		label: "AI and agents",
		icon: "ph:robot-duotone",
		intro: "Recent, and in daily use. I've run my own agentic system since February 2026.",
	},
	{
		key: "backend",
		label: "Backend and APIs",
		icon: "ph:brackets-curly",
		intro: "Most of my paid work. PHP and Laravel for the bulk of it, Node and Python where the job called for them.",
	},
	{
		key: "frontend",
		label: "Frontend",
		icon: "ph:browser-duotone",
		intro: "The longest-running part of this list. Vue for applications, Astro for sites like this one.",
	},
	{
		key: "data",
		label: "Data",
		icon: "ph:database-duotone",
		intro: "Mostly MySQL, behind the systems I've built, with Redis for caching and queues.",
	},
	{
		key: "infrastructure",
		label: "Infrastructure and DevOps",
		icon: "ph:hard-drives-duotone",
		intro: "I set up, deploy and run the servers for the systems I build, for small and mid-sized businesses. If the role needs infrastructure run at enterprise scale, I'm not your candidate.",
	},
	{
		key: "platforms",
		label: "Platforms and integrations",
		icon: "ph:plugs-connected-duotone",
		intro: "The commerce, CRM and marketing systems clients already ran, and the work of connecting them.",
	},
	{
		key: "tooling",
		label: "Tooling and delivery",
		icon: "ph:wrench-duotone",
		intro: "Version control, build tools, API clients and the trackers the work ran through.",
	},
] as const satisfies readonly SkillArea[];

export type SkillAreaKey = (typeof SKILL_AREAS)[number]["key"];

export const SKILL_AREA_KEYS = SKILL_AREAS.map((area) => area.key) as [SkillAreaKey, ...SkillAreaKey[]];
