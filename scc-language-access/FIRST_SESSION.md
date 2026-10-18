# First session: October 15 — 45 minutes

Today's outcome: a project folder you can open in VS Code, an understood data model, and your first HTML search form.

## 1. Open the project — 5 minutes

Extract the starter ZIP. In VS Code choose File > Open Folder and select scc-language-access. Keep this separate from the transit and biomedical research folders.

## 2. Understand the five records — 15 minutes

Open data/services.json. Read Asian Law Alliance, the ombudsman program and SCFHP first. Follow their source URLs. Find:

- a documented service-language list;
- a list whose staff/interpreter method is not specified;
- an interpreter offer that does not enumerate particular languages.

Notice that provider_contacted is false and coordinates are null. Source-reviewed is a description of the public webpage check, not a promise of current staff availability.

## 3. Create the first app files — 20 minutes

Create index.html, styles.css and app.js in this folder. Write a basic HTML page with a title, one sentence explaining the purpose, and a form containing:

- Service language: start by wiring Spanish (es), Vietnamese (vi), Hindi (hi), Mandarin (cmn) and Cantonese (yue), plus an All option.
- Service category: Work support; Legal and advocacy; Benefits and health access; All.
- City: San Jose; Mountain View; All.
- A Search button.
- An empty results area below the form.

Use English for today's page text. Interface-language choices are added through the translation system on October 19; the service-language filter is already the core function today. Give every form control a visible label. Link styles.css and app.js from index.html.

Write the form yourself so you can explain its structure. Targeted examples and debugging can support this step. You do not need to finish filtering tonight.

## 4. Save progress — 5 minutes

If Git is installed, initialize a repository from VS Code's Source Control panel. Make a first commit accurately described as project setup and source research. Continue committing real increments during development. Add a short entry below describing what you personally implemented and one thing you learned.

Session notes:
- Implemented:
- Learned:
- Questions:

## Start a local preview once index.html exists

From VS Code's terminal in this folder, run:

```text
python -m http.server 8000
```

Open http://localhost:8000 in your browser. Python is only serving the local files. Our app code will be HTML, CSS and JavaScript.

## First matching exercise, next session

Predict the expected behavior before implementing it:

- Hindi + legal/advocacy: the ombudsman record is a documented language listing; its program eligibility must stay visible.
- Vietnamese + legal/advocacy: Asian Law Alliance lists staff/volunteer help.
- Vietnamese + benefits/health access: distinguish the SSA translated page from interpreter access whose languages are unspecified.
- Italian: these five records do not establish a confirmed Italian-speaking service; a general interpreter-request option may be shown with its restriction and uncertainty.

The app must make those distinctions visible. This exercise becomes a small set of meaningful checks for your own matching code.
