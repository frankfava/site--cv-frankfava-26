import { buildRoleStructure } from "../blueprints/role";
import { buildBlueprint } from "@/lib/blueprints";
import type { BlueprintEntry } from "@/lib/blueprints";
import type { RoleDefinition } from "@/lib/roles";
import { codingYears, yearsIn } from "@/lib/spans";
import { inWords } from "@/utils/number";

export const blueprint = buildBlueprint(buildRoleStructure("Engineering Manager"));

export const entry: BlueprintEntry = {
	slug: "engineering-manager",
	title: "Engineering Manager",
	description:
		"I have owned the whole arc myself, so I know what I am asking for when I hand a piece of it over. Coaching was my first profession. Leading engineers since 2020, and technical direction as a fractional CTO.",
	blueprint,
	config: {
		// search: { enabled: false },
		layout: { showSidebar: false, showFooter: true },
	},
};

export const definition: RoleDefinition = {
	summary: "I have been on the receiving end of every handoff I will ever make, which is what I bring to running a team.",
	slug: entry.slug,
	featuredSkills: ["LARAVEL", "PHP", "VUEJS", "TYPESCRIPT", "AWS", "DOCKER", "CLAUDE", "API", "POSTGRESQL", "FILAMENTPHP"],
	featuredCapabilities: ["lead", "arch", "code", "ai"],
	featuredProjects: ["nas", "savr-admin-panels", "ai-skill-create-mvp"],
	featuredCaseStudies: ["nas", "savr-admin-panels"],
	featuredCertifications: ["ici-cert-leadership", "ici-cert-coaching", "testdome-leadership", "testdome-people", "testdome-ai"],
	featuredTransferableSkills: ["coaching-skills", "ability-to-lead", "project-management", "team-player"],
	pitch: {
		whyNow: {
			paragraphs: [
				`I have owned the whole arc for ${codingYears()} years, and the part I kept choosing was the people half. Coaching paid me for five years before software did. Since then it has been training juniors, running the reviews and retros, writing the task we screened candidates with, and holding the architecture and the order of work that other developers built inside. This role makes that the job rather than the part I fit around the code.`,
				`Concretely: I've led and grown developers, run code reviews and retros, contributed to hiring, and owned the technical direction and delivery of production systems as a fractional CTO. The move into EM makes the people-and-delivery half of that work the centre of the role, while staying close enough to the code to keep a team's trust.`,
			],
		},
		lead: "An EM builds a team that ships and keeps it healthy, while staying technically credible enough that the team listens. I have owned the whole arc myself, so I know what I am actually asking for when I hand a piece of it to someone else.",
		pillars: [
			{
				icon: "ph:hand-heart-duotone",
				title: "Coaching is my original craft",
				body: "Five years of it professionally before I was a developer, and an ICI Advanced Practitioner of Executive and Leadership Coaching. The 1:1s, the honest feedback and the career conversations are the work I trained in, now pointed at engineers.",
			},
			{
				icon: "ph:users-three-duotone",
				title: "Leading engineers, not just projects",
				body: "Lead Full-stack Developer at iGoMoon, where I ran code reviews and retros, trained junior developers, and contributed to hiring, including the coding task used to screen candidates. At National Auto Service I hold the architecture and technical direction the developers work inside, and I decide what gets built and in what order.",
			},
			{
				icon: "ph:blueprint-duotone",
				title: "Owning technical direction and delivery",
				body: `Fractional CTO at National Auto Service for ${inWords(yearsIn("nas"))} years. Owned architecture, security, sprint delivery and product strategy for a platform now used across ~90% of Australia. I set the direction and stayed accountable for what shipped, not just for my own diffs.`,
			},
			{
				icon: "ph:sparkle-duotone",
				title: "Technically credible, and I run the AI myself",
				body: `${codingYears()} years multi-stack across Laravel, Vue, React and Astro, most recently Senior Software Engineer at SAVR. Claude Code daily, and agents I built and run in production. I lead from technical credibility, and I know where AI helps a team ship and where it does not.`,
			},
		],
		whatTranslates: {
			title: "What translates into engineering management",
			bullets: [
				{ from: "Five years as a professional coach before I wrote code", to: "growing individuals through 1:1s, feedback and career development." },
				{ from: "Trained juniors and built the hiring screen at iGoMoon", to: "hiring, onboarding, and raising the bar of a team." },
				{ from: "Fractional CTO owning delivery at National Auto Service", to: "owning a team's priorities, delivery health and technical direction." },
				{ from: "Held the architecture other developers built inside at National Auto Service", to: "setting what a team builds, in what order, and what good looks like." },
				{ from: `${codingYears()} years building multi-stack code`, to: "the technical credibility to lead engineers and earn their trust." },
			],
		},
	},
	mappings: [
		{
			from: { label: "Lead Full-stack Developer at iGoMoon (Stockholm digital agency)" },
			to: "Leading, mentoring and growing a team of engineers",
			note: "Ran code reviews and retros, trained junior developers, and contributed to hiring, including the coding task used to screen candidates.",
		},
		{
			from: { label: "Five years as a professional coach before I was a developer" },
			to: "The people-development core of engineering management",
			note: "The 1:1s, feedback and career-growth work an EM lives on is my original profession.",
		},
		{
			from: { label: `Fractional CTO at National Auto Service (${yearsIn("nas")} years)` },
			to: "Owning a team's technical direction, delivery and priorities",
			note: "Set architecture, security and product strategy and stayed accountable for delivery on a platform now used across ~90% of Australia.",
		},
		{
			from: { label: "Held the architecture and technical direction developers worked inside at National Auto Service" },
			to: "Deciding what a team builds and in what order",
		},
		{
			from: { label: "Multi-stack production work + Senior Software Engineer at SAVR" },
			to: "Technical credibility to lead engineers, not just administer them",
			note: "I can run an architecture discussion and review at a high bar, which is what earns a strong team's trust.",
		},
		{
			from: { label: "AI-native workflow: daily Claude Code + Cursor, published custom skills" },
			to: "Championing AI-assisted engineering within a team",
			note: "First-hand practice with agentic coding tools, which is what the AI-forward EM roles are asking a leader to bring.",
		},
	],
};
