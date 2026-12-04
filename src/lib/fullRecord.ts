/** The deeper pages, as cards. */
import { getCollection } from "astro:content";
import { createWorkHistoryManager } from "@/lib/collections/workHistory";
import type { _Card } from "@/types";
import { SKILL_AREAS } from "@/data/skillAreas";

export interface Destination extends _Card {}

export async function destinations(): Promise<Destination[]> {
	// This count sits on the card linking to the list, so it has to match what
	// the list actually shows.
	const [projects, certifications, work, skills] = await Promise.all([
		getCollection("projects", ({ data }) => !data.draft && data.listed),
		getCollection("certifications"),
		createWorkHistoryManager(),
		getCollection("skills"),
	]);

	const careerStart = work.earliestStart();

	return [
		{
			eyebrow: `${projects.length} projects`,
			title: "Work",
			titleIcon: "ph:lego-duotone",
			body: "What each project was handed, the call I made, and what it produced.",
			link: {
				href: "/work",
			},
		},
		{
			eyebrow: "Built and operated",
			title: "AI practice",
			titleIcon: "ph:sparkle-duotone",
			body: "The agentic tooling I run daily, published tools I've authored, and what I actually use them for.",
			link: {
				href: "/ai",
			},
		},
		{
			eyebrow: `${work._get().length} roles${careerStart ? ` · ${careerStart.getFullYear()} → Present` : ""}`,
			title: "Experience",
			titleIcon: "ph:calendar-star-duotone",
			body: "Every role, most recent first, and the chart that reads the whole span a year at a time.",
			link: {
				href: "/experience",
			},
		},
		{
			eyebrow: `${skills.length} skills · ${SKILL_AREAS.length} areas`,
			title: "Skills",
			titleIcon: "ph:brackets-curly",
			body: "What I can do in each area, where I've done it, and where it stops.",
			link: {
				href: "/skills",
			},
		},
		{
			eyebrow: "Temperament",
			title: "About me",
			titleIcon: "ph:fingerprint-simple-duotone",
			body: "Who I am, how I behave under pressure, where my depth stops, and what the personality tests make of me.",
			link: {
				href: "/about",
			},
		},
		{
			eyebrow: `${certifications.length} certifications`,
			title: "Credentials",
			titleIcon: "ph:ladder-duotone",
			body: "What I have, what I don't, and every credential linked back to the issuer.",
			link: {
				href: "/credentials",
			},
		},
		{
			eyebrow: "Printable",
			title: "One-pager",
			titleIcon: "ph:file-duotone",
			body: "The scannable printable version, for a fast skim.",
			link: {
				href: "/one-pager",
			},
		},
	];
}
