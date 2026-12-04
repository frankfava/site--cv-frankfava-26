---
draft: false
featured: true
order: 35
title: "Frankenverse: A Self-Hosted Agentic System"
type: 'Personal Project'
summary: "A production agentic system I built and run every day. My own knowledge base wired to Claude through a self-hosted MCP server, with custom skills and workflows that do the everyday work and run unattended on a schedule."
startDate: "Feb 2026"
caseStudy:
    audience: open-source
    problem: Almost everyone has run an agent. Almost nobody has run one unattended for months, and that gap is where the engineering is.
    solution: My own knowledge base wired to Claude through a self-hosted MCP server, with skills and workflows that hold state across sessions and run on a schedule.
    build: Built and operated it myself. Explicit tool scopes, guardrails, per-task model selection, version-controlled agent definitions, and a VPS I administer.
    outcome: Running daily since February 2026 as a real dependency rather than a demo. When a scheduled run collided with sync and split twelve files, I found it and fixed it.
duration: null
highlights: [
	"Self-hosted an MCP (Model Context Protocol) server on my own VPS - encrypted at rest, reachable remotely over HTTPS and WebDAV - so agents can read and write a live knowledge base from anywhere.",
	"Built a library of custom Claude Code skills and sub-agents that run autonomously: routing inputs, holding state across sessions, and taking real actions (scheduling, reminders, external API calls) rather than one-shot prompting.",
	"Owned the agent architecture end-to-end - orchestration, tool use, guardrails, model selection, and change control on the agent definitions themselves - the same production concerns an AI-product team faces.",
	"I operate it daily as a real dependency, not a demo. The difference between having used agents and having lived with them in production.",
]
skills : [
	"CLAUDE",
	"MCP",
	"AGENTIC",
	"PROMPTENG",
	"DOCKER",
	"ANSIBLE",
	"SSH",
]
stillRunning:
    ownership: mine
    live: true
    status: "Live · daily"
    figure: "Unattended"
    figureNote: "runs on a schedule"
    body: "My own knowledge base wired to Claude through a self-hosted MCP server on a box I administer. Skills and workflows with tool scoping, guardrails and version-controlled definitions."
    rank: 2
    title: "Frankenverse agentic system"
---
