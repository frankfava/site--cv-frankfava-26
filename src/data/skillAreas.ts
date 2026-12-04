/**
 * The areas the skills are grouped by. A recruiter hiring for one area should
 * be able to go straight to it and judge the fit from that area alone: what I
 * use, where I've used it, and where the depth stops.
 *
 * Proof only points at projects, and each line restates what that project
 * already records. Limits describe the shape of what is there; they are not
 * softened, because a gap here is a no-fit worth finding early.
 */

export interface SkillAreaProof {
	/** A project id from `src/data/projects`. */
	project: string;
	/** What this project shows about this area, in one line. */
	line: string;
}

export interface SkillArea {
	key: string;
	label: string;
	icon: string;
	intro: string;
	proof?: readonly SkillAreaProof[];
	limits?: string;
}

export const SKILL_AREAS = [
	{
		key: "ai",
		label: "AI and agents",
		icon: "ph:robot-duotone",
		intro: "Agentic systems I build and run myself, in daily use since February 2026, plus a separate one built for a client and running in production.",
		proof: [
			{ project: "frankenverse-agentic-system", line: "A self-hosted MCP server and a library of Claude Code skills and sub-agents that run unattended on a schedule." },
			{ project: "ai-skill-create-mvp", line: "My delivery method packaged as a Claude Code skill anyone can run, resumable across sessions." },
			{ project: "nas", line: "An MCP server in production since November 2026, giving the admin team analytics through an agent with permissions scoped per role." },
		],
		limits: "Everything here dates from 2026. It is application work: agents, tools, prompts and context, not model training.",
	},
	{
		key: "backend",
		label: "Backend and APIs",
		icon: "ph:brackets-curly",
		intro: "Most of my paid work. PHP and Laravel for the bulk of it, Node and Python where the job called for them.",
		proof: [
			{ project: "nas", line: "A Laravel platform with a customer REST API, Redis queues for push notifications, and companion apps joined through a custom API." },
			{ project: "savr-admin-panels", line: "Three production admin panels for a Stockholm fintech, two of them in FilamentPHP." },
			{ project: "sales-game", line: "Lead developer on a multi-tenant Laravel SaaS, tuned for 500+ players updating live." },
		],
		limits: "PHP and Laravel are the depth. Python is the lighter language, rated proficient.",
	},
	{
		key: "frontend",
		label: "Frontend",
		icon: "ph:browser-duotone",
		intro: "The longest-running part of this list. Vue for applications, Astro for sites like this one.",
		proof: [
			{ project: "nas", line: "A single-page app designed and built from the ground up in Vue." },
			{ project: "keystone", line: "A headless Astro site with a 100/100 Lighthouse SEO score." },
			{ project: "hubspot-fieldsjs", line: "An open-source HubSpot module tool the HubSpot core team cites in its documentation." },
		],
		limits: "Vue is the depth. React is working knowledge, rated proficient.",
	},
	{
		key: "data",
		label: "Data",
		icon: "ph:database-duotone",
		intro: "The databases behind the systems I've built, with Redis for caching and queues.",
		proof: [
			{ project: "savr-delta-system", line: "Rebuilt an ingestion pipeline that rewrote every row on every run, about three hours, so it writes only the rows that changed." },
			{ project: "nas", line: "Designed the database structure, with Redis caching and queues in front of it." },
		],
		limits: "Databases behind applications. MySQL is the depth; PostgreSQL, Snowflake and RDS are two to three years each.",
	},
	{
		key: "infrastructure",
		label: "Infrastructure and DevOps",
		icon: "ph:hard-drives-duotone",
		intro: "I set up, deploy and run the servers for the systems I build.",
		proof: [
			{ project: "frankenverse-agentic-system", line: "A VPS I administer: encrypted at rest, reachable over HTTPS and WebDAV, running scheduled agents unattended." },
			{ project: "nas", line: "In charge of maintenance and security of the live platform since 2022." },
		],
		limits: "Small and mid-sized systems, run by me. Nothing here is enterprise scale, so if the role needs that, I'm not your candidate.",
	},
	{
		key: "platforms",
		label: "Platforms and integrations",
		icon: "ph:plugs-connected-duotone",
		intro: "The commerce, CRM and marketing systems clients already ran, and the work of connecting them.",
		proof: [
			{ project: "nas", line: "Integrations with Google Maps, HubSpot CRM and Clicksend, plus companion apps in Nova, WordPress and HubSpot CMS." },
			{ project: "hubspot-fieldsjs", line: "A developer tool built inside HubSpot's platform that HubSpot went on to reference." },
		],
		limits: "WordPress and WooCommerce are the depth. The rest are two to four years each, on client work.",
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

export const skillArea = (key: string): SkillArea | undefined => SKILL_AREAS.find((area) => area.key === key);
