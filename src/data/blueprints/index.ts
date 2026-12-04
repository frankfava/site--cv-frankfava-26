/**
 * Catalog of every page-driving blueprint.
 *
 * Each entry maps a stable slug → an assembled `BlueprintBuilder`, plus the
 * page-shell config that blueprint carries: the search index its dialog
 * queries, and its layout chrome. The slug is the page's route unless `path`
 * overrides it.
 *
 * Search:
 * - An entry naming no index carries no search. The indicies themselves live in
 * `@/data/search`.
 *
 * Every blueprint file exports its own `entry`.
 */

import { buildBlueprintEntry, type BlueprintEntry, type BlueprintComponentSchema } from "@/lib/blueprints";
import * as sections from "./_sectionRegistry";
import { codingYears } from "@/lib/spans";
import { inWords } from "@/utils/number";

export const home = buildBlueprintEntry({
	slug: "home",
	title: "Frank Fava CV",
	description: `I win the work, scope it, design it, build it and run it. ${inWords(codingYears(), "Sentence")} years with no delivery team behind me, and still the one called when it breaks.`,
	blueprint: {
		yourProblem: sections.yourProblem,
		stillRunning: sections.stillRunning,
		roleDossiers: sections.roleDossiers,
		beforeWeTalk: sections.beforeWeTalk,
		fullRecord: sections.fullRecord,
	} as const satisfies BlueprintComponentSchema,
	path: "/",
	config: {
		search: { index: "site" },
		// layout: { showSidebar: false },
	},
});

export const work = buildBlueprintEntry({
	slug: "work",
	title: "Work",
	description: "What each project was handed, the call I made, and what it produced.",
	blueprint: {
		projects: sections.projects,
		references: sections.references,
		fullRecord: sections.fullRecord,
	} as const satisfies BlueprintComponentSchema,
	config: {
		search: { index: "site" },
	},
});

export const skills = buildBlueprintEntry({
	slug: "skills",
	title: "Skills",
	description: "What I can do in each area, where I've done it, and where it stops.",
	blueprint: {
		capability: sections.capability,
		...sections.skillAreas,
		skills: sections.skills,
		fullRecord: sections.fullRecord,
	} as const satisfies BlueprintComponentSchema,
	config: {
		search: { index: "site" },
	},
});

export const ai = buildBlueprintEntry({
	slug: "ai",
	title: "AI practice",
	description: "The agentic system I run daily, the tools I have published, and what I use them for.",
	blueprint: {
		practice: sections.practice,
		fullRecord: sections.fullRecord,
	} as const satisfies BlueprintComponentSchema,
	config: {
		search: { index: "site" },
	},
});

export const experience = buildBlueprintEntry({
	slug: "experience",
	title: "Experience",
	description: "Every role, most recent first. The titles change and the job underneath them does not.",
	blueprint: {
		trackRecord: sections.trackRecord,
		history: sections.history,
		achievements: sections.achievements,
		fullRecord: sections.fullRecord,
	} as const satisfies BlueprintComponentSchema,
	config: {
		search: { index: "site" },
	},
});

export const about = buildBlueprintEntry({
	slug: "about",
	title: "About me",
	description: "Who I am, how I behave under pressure, what I'm still learning, and what the personality tests make of me.",
	blueprint: {
		quickIntro: sections.quickIntro,
		transferableSkills: sections.transferableSkills,
		self: sections.self,
		learning: sections.learning,
		personalityTests: sections.personalityTests,
		fullRecord: sections.fullRecord,
	} as const satisfies BlueprintComponentSchema,
	config: {
		search: { index: "site" },
	},
});

export const credentials = buildBlueprintEntry({
	slug: "credentials",
	title: "Credentials",
	description: "What I have, what I don't, and every credential linked back to the issuer.",
	blueprint: {
		languages: sections.languages,
		education: sections.education,
		certifications: sections.certifications,
		fullRecord: sections.fullRecord,
	} as const satisfies BlueprintComponentSchema,
	config: {
		search: { index: "site" },
	},
});

export const blueprints: Record<string, BlueprintEntry> = {
	home,
	skills,
	work,
	ai,
	experience,
	about,
	credentials,
};

export const blueprintSlugs: string[] = Object.keys(blueprints);
