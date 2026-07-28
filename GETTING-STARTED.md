# Getting Started

This template is designed to be used by a non-technical person with Claude Code as their guide. The flow below creates a **brand-new private GitHub repo** from this template, clones it locally, installs dependencies, and hands off to Claude Code for customisation.

## Prerequisites

Before you begin, you need three things on your machine:

1. **Node.js 18 or later** — [nodejs.org](https://nodejs.org). Install the "LTS" version.
2. **Claude Code** — [claude.ai/code](https://claude.ai/code). Follow the install instructions there.
3. **GitHub CLI (`gh`)** — [cli.github.com](https://cli.github.com). Install and then run `gh auth login` in a terminal once to sign in.

If any of the above is missing, set it up first.

## The one message to paste into Claude Code

Open a terminal, run `claude`, then paste this entire message:

```
I want to set up a new website using the NS website template. Please help me create my own GitHub repo from the template, clone it locally, install dependencies, and tell me how to start customising it.

Here's what's happening:

- The template lives at https://github.com/Novosapien/ns-website-template. It's a public "GitHub template repository" — which means I can create a brand-new repo from it that has no connection to the original.
- I want my new repo to follow the standardised naming: "{brand-slug}-website", where {brand-slug} is my brand name in lowercase with hyphens (e.g., "Acme Corp" → "acme-corp-website"; "Lümio AI" → "lumio-ai-website" — strip accents and punctuation, ASCII only).

Here's what I need you to do step by step. Ask one question at a time and wait for my answer. Don't assume.

1. First, ask me what the brand name is (the company/product this website is for). Then derive the slug from it and confirm the repo name with me: "Your repo will be called <owner>/<brand-slug>-website. Confirm?"

2. Before finalising the name, ask me which GitHub account or organisation to create the new repo under. Run `gh api user/orgs --jq '.[].login'` and show me the list of orgs I belong to, plus my personal account. Let me pick. (The new repo should NOT live under the Novosapien org — it should be under a client org or my personal account.)

3. Once the name and owner are confirmed, ask me where on my machine to put the local clone. Suggest a sensible default like ~/Projects or ~/Desktop. If I'm not sure what a directory is, help me figure out a good location.

4. Create the repo and clone it in one step:
   gh repo create <owner>/<brand-slug>-website --template Novosapien/ns-website-template --private --clone

   Important: --template creates a fresh repo from the template (no fork relationship, single initial commit). --private keeps it private. --clone clones it to the current directory.

   If I want the clone in a different location than the current directory, cd there first.

5. After cloning succeeds, cd into the new directory and run:
   npm install

   This takes 30 seconds to 2 minutes.

6. Once install succeeds, verify the build works:
   npm run build

   Report any errors. The build should pass cleanly on a fresh template.

7. Confirm everything is good and give me the exact commands to start customising. Format them so I can copy-paste:

   Open a new terminal window (explain how based on my operating system — Terminal on macOS, Windows Terminal on Windows), then paste this:

   cd <full-path-to-my-new-project> && claude --model opus

8. Explain that once I'm in that new Claude Code session, I can describe what I want in plain English. Give me example first things to say:
   - "Set up this site for my brand [name]" — triggers /brand-setup
   - "Our colours are #0B2545 and #FFC857" — triggers /colour-palette
   - "Wire up Google Analytics" — triggers /analytics-setup
   - "Add a pricing page" — triggers /page-builder
   - "Deploy this to Vercel" — triggers /deploy-vercel

   Mention that CLAUDE.md in the new repo has a complete skill decision table, and Claude will invoke the right skill automatically based on what I say.

Keep your responses friendly and simple. Don't use jargon without explaining it. If something goes wrong (gh not authed, permission denied, command fails), help me debug before moving to the next step.
```

## If something goes wrong

Common issues and fixes:

- **"gh: command not found"** → GitHub CLI isn't installed. Install from [cli.github.com](https://cli.github.com) and restart the terminal.
- **"gh auth status" shows logged out** → Run `gh auth login` in the terminal and follow the prompts.
- **`npm install` fails** → Check Node.js version with `node --version`. It should be 18 or higher. If not, update Node.js.
- **Still stuck** → Open a terminal, run `claude`, describe what went wrong, paste the error message. Claude will help.

## Fallback: GitHub UI flow

If the CLI flow fails, you can create the repo manually:

1. Go to [github.com/Novosapien/ns-website-template](https://github.com/Novosapien/ns-website-template).
2. Click the green **"Use this template"** button → **"Create a new repository"**.
3. **Owner**: pick your personal account or the target organisation (not `Novosapien`).
4. **Repository name**: `{brand-slug}-website` (lowercase, hyphens, e.g. `acme-corp-website`).
5. **Visibility**: Private.
6. Click **"Create repository"**.
7. On the new repo's page, click the green **"Code"** button → copy the HTTPS URL.
8. In a terminal, `cd` to where you want the project to live, then:
   ```
   git clone <paste-the-url>
   cd <brand-slug-website>
   npm install
   claude --model opus
   ```

Then continue inside Claude Code — it'll know what to do next.
