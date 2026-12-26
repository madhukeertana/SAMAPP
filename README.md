# SAMAPP

## Proof, the study app

A static study app: no build step, server or accounts. Open `index.html`, or deploy the folder as it is.

- `lessons-1.js`, `lessons-2.js`, `lessons-3.js`: the recipes, one file per trimester. Add one by copying an `L(...)` line with a new id.
- `syllabus.js`: KL Y26 CSE (PBL) first-year modules and topics.
- `app.js`: sessions, spaced revision, exams, attendance and progress.

To deploy on Vercel, import this repo as a **new** project with the framework preset set to "Other".
Progress is saved in the browser (localStorage). The Shelf page can export a backup file and import it again.
