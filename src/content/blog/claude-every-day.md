---
title: How to get the most out of Claude every day
date: 2026-11-27
summary: Projects, memory, skills, sharper prompts and a few Claude Code habits that turn Claude from a chatbot into a teammate who already knows your work.
tags: [AI, Claude, Productivity]
---

Most people use Claude like a smarter search box: open a chat, type a question, copy the answer, close the tab. Tomorrow they start from zero again.

The people who get 10x more out of it aren't using a secret prompt. They've set up **context** once and built a few **habits**. That's what this episode is about.

## 1. Stop re-explaining yourself

Every time you paste "I'm a developer working on a Next.js app that..." into a new chat, you're paying a tax. Two features remove it.

**Projects.** A project is a workspace with its own files, instructions and chats. Upload the docs that matter (a spec, your style guide, a codebase summary), write a few lines of instructions, and every chat inside starts with that context loaded.

**Memory.** Claude can build a memory from your past chats so it remembers who you are and what you're working on. It's on by default on the Free, Pro and Max plans, and each project keeps its own memory separate from your other projects. If you want a clean slate for one conversation, you can switch memory off for that chat from the **+** menu before sending your first message.

How I'd set it up:

- One project per area of your life: *Day job*, *Side project*, *YouTube scripts*, *Learning*.
- In each, a short instruction block: who you are, what "good" looks like, what to avoid.
- A few reference files you'd otherwise paste over and over.

## 2. Brief it like a smart new teammate

Anthropic's own prompting guide boils down to one idea: Claude does what you *say*, not what you *meant*. A useful test from that guide: if a colleague with no context would be confused by your prompt, Claude will be too.

**Use action verbs.** "Can you suggest improvements to this function?" gets suggestions. "Rewrite this function to be faster" gets a rewrite.

**Say why, not just what.** Instead of "never use bullet points", say "this will be read aloud by a voice assistant, so write in full sentences". With the reason, Claude can handle cases you didn't think of.

**Show examples.** A few good examples are one of the most reliable ways to control tone and format. The guide suggests 3–5, wrapped in `<example>` tags, and different enough from each other that Claude doesn't copy one pattern blindly.

**Structure with tags.** When a prompt mixes instructions, data and examples, separate them:

```xml
<instructions>
Summarize this incident for a non-technical customer in 4 sentences.
Be honest about the cause. No jargon.
</instructions>

<incident_report>
...paste the report here...
</incident_report>
```

**Long documents go first, question last.** For big inputs, put the documents at the top and your question at the end. Anthropic reports this can improve answers by up to 30% on complex, multi-document tasks. For long material, also ask Claude to pull out the relevant quotes first, then answer from them.

**Say what you want, not what you don't.** "Write in flowing paragraphs" works better than "don't use markdown".

### Before and after

> **Before:** "write a linkedin post about my new project"

> **After:** "Write a LinkedIn post announcing Keepable, a tool I built that saves and tags links so they stop getting lost. Audience: developers and PMs. Tone: excited but not salesy, first person. Under 120 words, end with a question to get comments. Here are two posts I've written before so you can match my voice: `<example>`...`</example>`"

Same model. Completely different result.

## 3. Turn repeat work into skills

If prompts are one-off instructions, **skills** are saved playbooks. A skill is a folder of instructions (and optionally scripts or templates) that Claude loads only when the task calls for it.

The way I think about it:

- **Projects** = background knowledge that's always there.
- **Skills** = procedures that switch on when needed, in any chat.

Good first skills: "write my PR description the way my team likes", "turn a video transcript into a blog draft", "review a pull request against our checklist". A simple rule from Anthropic's Claude Code tips: if you do something more than once a day, make it a skill.

## 4. Connect your real tools

**Connectors** let Claude read from the apps you already use, like your docs, calendar, email or Slack, so it can work with your real context instead of whatever you remembered to paste. "Summarize what changed in the design doc since Monday and draft a reply to the thread about it" becomes a single request.

## 5. If you write code: Claude Code habits

This is where I spend most of my day. A few habits make the biggest difference:

1. **Run `/init` once per repo.** Claude reads the project and writes a `CLAUDE.md` file with your build commands, structure and conventions. Every future session starts from it. Keep it short, like a cheat sheet rather than full documentation.
2. **Teach it from its mistakes.** When Claude gets something wrong, fix it, then tell it to update `CLAUDE.md` so it doesn't happen again. Over a few weeks this file becomes your team's memory.
3. **Plan before building.** Press **Shift+Tab** to switch into plan mode, agree on the plan, then let it execute. If things go off the rails, go back to planning instead of patching mid-way.
4. **Give it a way to check its work.** Tests, a build command, or a browser it can look at. Anthropic calls this the single most important tip: Claude can iterate when it can verify its own output.
5. **Point, don't paste.** Type `@` and a file path to pull a file into context instead of pasting 200 lines.
6. **Use subagents for side quests.** Let a subagent research or review in its own context so the main session stays focused.

## My daily loop

- **Morning:** open the *Day job* project, ask for a plan for the day based on my notes and calendar.
- **Building:** Claude Code in plan mode for anything bigger than a small fix, with tests as the check.
- **Writing:** a skill turns rough notes into a draft in my voice, and I edit from there.
- **Evening:** one question about something I didn't understand today. Learning compounds.

## Cheat sheet

| Problem | Fix |
| --- | --- |
| Re-explaining context every chat | Projects + memory |
| Generic, "AI-sounding" output | Examples of your own writing, in `<example>` tags |
| Wrong format | Say the format explicitly, and why |
| Long documents, vague answers | Docs first, question last, quotes before answering |
| Same task every day | Make it a skill |
| Claude keeps repeating a coding mistake | Add the rule to `CLAUDE.md` |
| Big code change goes sideways | Plan mode first, tests as verification |

Set this up once and Claude stops being a tool you visit and becomes a teammate who's already up to speed.

---

**Sources**

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), Claude docs
- [Use Claude's chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context), Claude Help Center
- [How can I create and manage projects?](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects), Claude Help Center
- [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills), Claude Help Center
- [Claude Code power user tips](https://support.claude.com/en/articles/14554000-claude-code-power-user-tips), Claude Help Center
