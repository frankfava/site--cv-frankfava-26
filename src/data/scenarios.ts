/**
 * Problems I have actually been handed, each answered with the real
 * engagement rather than a hypothetical.
 */
import type { _Card } from "@/types";
import { nasClientStart, nasClientYears, startYearOf } from "@/lib/spans";

export interface Scenario extends _Card {
	card: _Card;
	proof: Array<{ figure: string; note: string }>;
}

export const SCENARIOS: Scenario[] = [
	{
		key: "presales",
		card: {
			eyebrow: "Pre-sales",
			title: "We need someone who can sell the architecture, not just draw it.",
		},
		eyebrow: "FLIC Sites and freelance · 160+ projects",
		title: "Customers arrive with a solution already chosen. The job is finding the problem it was meant to solve.",
		body: "Every project started with me in a room arguing a proposal against agencies with more people and better decks. I quoted work, lost some of it, and learned why, because scoping to win is how you lose money on delivery. And there was no handover to a delivery team: what I promised in the room is what I then had to make exist, which is a very effective discipline on what you promise. Over a million kronor came from one client who kept renewing.",
		proof: [
			{ figure: "160+", note: "sold and delivered" },
			{ figure: "~40", note: "clients they were spread across" },
			{ figure: "1.6M+", note: "SEK billed freelance" },
		],
	},
	{
		key: "agents",
		card: {
			eyebrow: "AI",
			title: "We want agents in front of customers and we don't know where to start.",
		},
		eyebrow: "National Auto Service and Frankenverse · in production since Nov 2026",
		title: "There is one in a customer's system right now, and read only was the decision.",
		body: "National Auto Service has run an MCP server in production since November 2026. It gives the admin team analytics through an agent, with permissions scoped per role: the CEO can query across the whole company and run free-form SQL, the admin team cannot. Read only is a choice about blast radius, not a limit of the tool. A separate system of my own has run daily since February 2026, unconnected to theirs: my own knowledge base wired to Claude through a self-hosted MCP server on a VPS I administer, with explicit tool scopes, guardrails, version-controlled definitions and scheduled runs nobody watches. Almost everyone has run an agent once. Running one unattended for months is where you find out what it does when nobody is looking.",
		proof: [
			{ figure: "Nov 2026", note: "live in a customer's system" },
			{ figure: "Per role", note: "permissions, read only" },
			{ figure: "Unattended", note: "scheduled runs since Feb 2026" },
		],
	},
	{
		key: "enablement",
		card: {
			eyebrow: "Enablement",
			title: "Everyone here is using AI and nothing ships any faster.",
		},
		eyebrow: "Create MVP · published Jan 2026",
		title: "Nothing ships faster because everyone is one-shotting it at a blank prompt.",
		body: "So I packaged the method instead of the tool. A Claude Code skill that runs discovery, then planning, then implementation, and holds state between sessions so a build resumes where it stopped rather than starting over. Six hours from method to published skill. Getting people to actually take up a new way of working is a people problem before it is a tooling one, and coaching was my first profession.",
		proof: [
			{ figure: "6 hrs", note: "method to published skill" },
			{ figure: "Resumable", note: "state survives the session" },
		],
	},
	{
		key: "ops",
		card: {
			eyebrow: "Operations",
			title: "We need one person to own a system end to end, not a team of specialists.",
		},
		eyebrow: `National Auto Service · client since ${nasClientStart()}, fractional CTO since ${startYearOf("nas")}`,
		title: "One set of facts, and three ways in to the part of it that is yours.",
		body: "A customer brings a truck that needs work, NAS finds a mechanic, the mechanic reports back. All of it lived in phone calls and spreadsheets. What exists now is one domain model with three surfaces on it: internal operations, a customer portal and a contractor portal. A customer sees their own vehicles without ringing anybody, and a contractor sees only the jobs that are theirs. I argued the security, integrity and roadmap decisions in front of a CEO measured on fleet uptime rather than architecture, and I am still the one who gets called when it breaks.",
		proof: [
			{ figure: "3", note: "surfaces on one domain model" },
			{ figure: "~90%", note: "of the Australian market" },
			{ figure: `${nasClientYears()} yrs`, note: "with the same client" },
		],
	},
	{
		key: "team",
		card: {
			eyebrow: "Team",
			title: "Our juniors ship, but every project is built a different way.",
		},
		eyebrow: "iGoMoon · Stockholm agency, 2020 to 2022",
		title: "I wrote the standard down, then used code review to make it stick.",
		body: "Six months in I was made lead developer, with a team of juniors to bring up. Everyone building their own way was the actual problem, so I wrote the standard into the company knowledge base and ran the code reviews that held people to it. Retrospectives and workshops did the rest. I sat in with the CTO on hiring and wrote the coding task every candidate worked through, so they all arrived at the same bar. Most of that job is reading somebody else's code and working out what is worth keeping before you ask anyone to change it.",
		proof: [
			{ figure: "6 mo", note: "to lead developer" },
			{ figure: "Written standard", note: "the team built against" },
			{ figure: "Coding task", note: "used to screen candidates" },
		],
	},
	{
		key: "pipeline",
		card: {
			eyebrow: "Data",
			title: "Our pipeline is buckling and nobody wants to touch it.",
		},
		eyebrow: "SAVR · Stockholm fintech, 2025 to 2026",
		title: "It rewrote every row on every run. I made it write only the rows that had changed.",
		body: "Every run pulled the whole source and then overwrote the whole database, so every row was rewritten whether anything about it had changed or not. The run took about three hours. I kept the pull, cached it and compared it against what was already stored, which left only the writes that were a real change.",
		proof: [
			{ figure: "Delta writes", note: "instead of rewriting everything" },
			{ figure: "~3 hrs", note: "the run it replaced" },
		],
	},
];
