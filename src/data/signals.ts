/** What ends a conversation, and what has an answer. */
import type { _Card } from "@/types";
import { careerYears, codingStart, nasClientStart, nasClientYears, roleCount, startYearOf, yearsIn } from "@/lib/spans";
import { inWords } from "@/utils/number";

export interface Signal extends _Card {
	ends?: boolean;
	/** Keeps a signal off the page while its wording stays authored here. */
	hidden?: boolean;
}

export async function signals(): Promise<Signal[]> {
	return [
		{
			ends: false,
			title: "I work best when the working language is English",
			body: "My Swedish is basic. I can understand a fair amount.",
			turnLead: "It has not blocked me before.",
			turn: "I have worked at companies where Swedish was the company language. English is obviously the easiest for me, and I am still improving the Swedish.",
		},
		{
			ends: true,
			hidden: true,
			title: "No Swedish security clearance",
			body: "Säkerhetsklass 1–2 requires Swedish citizenship. I'm Australian and Italian, so it's legally closed to me.",
		},
		{
			ends: false,
			title: "I'm in Australia for weeks at a time, most years",
			body: "My family is in Sydney and I go back for extended stretches, most often around Christmas.",
			turnLead: "I can work remotely while I'm there.",
			turn: "The rest of the year I want the office - the environment, the collaborating, being amongst colleagues.",
		},
		{
			ends: false,
			title: "No university degree",
			body: "I don't have one.",
			turnLead: "And it hasn't been the gate.",
			turn: `${inWords(careerYears(), "Sentence")} years and ${inWords(roleCount())} roles hired on evidence, including a regulated fintech and a fractional CTO seat. The work is the qualification, and it's all on this site.`,
		},
		{
			ends: false,
			title: "Most of my career is self-employed, not corporate",
			body: "I've run my own business for more of my career than I've been an employee.",
			turnLead: "Which is exactly why I'm useful.",
			turn: "Nobody else was doing the selling, delivery, support, hiring or cashflow, so I had to do all of them. Most people at my level have only done one side of that table.",
		},
		{
			ends: false,
			title: "I started out as a coach, not an engineer",
			body: `Coaching was my profession from ${startYearOf("relationships-revealed")}. I didn't write software for money until ${codingStart().getFullYear()}, and the two overlapped while I wound the coaching down.`,
			turnLead: "It's the discovery skill.",
			turn: "Coaching is getting someone with a messy situation to a decision they'll act on. It's why an architecture review and a nervous CFO are the same conversation to me.",
		},
		{
			ends: false,
			title: "My CTO title is fractional, at a small company",
			body: "It runs on a retainer, not a full-time seat at scale.",
			turnLead: `${inWords(nasClientYears(), "Sentence")} years with the same company, and still the one called when it breaks.`,
			turn: `I have worked with them since ${nasClientStart()}, and held the CTO seat as their only technical voice for the last ${inWords(yearsIn("nas"))}. Accountability and duration are the proof here, rather than headcount.`,
		},
	].map((signal) => ({ ...signal, eyebrow: signal.ends ? "Ends it" : "Answered" }));
}
