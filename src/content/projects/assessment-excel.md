---
title: Assessment Excel
draft: false
group: internship
org: PT Siaga Abdi Utama
category: Assessment Platform
summary: An interactive case-study and Excel-simulation assessment platform; I added a test timer, fixed Excel/PDF export of results and reworked the results page.
year: "2026" # TODO: exact months
role: Full-Stack Developer Intern
tech: [Excel Export, PDF Export, ESLint]
confidential: true
cover: ../../assets/projects/assessment-excel/cover.png
gallery:
  - { src: ../../assets/projects/assessment-excel/01.png, alt: Sign-in page with validation toasts }
  - { src: ../../assets/projects/assessment-excel/02.png, alt: Results page before the rework }
  - { src: ../../assets/projects/assessment-excel/03.png, alt: Results page after the rework — statuses, sorting and export }
order: 9
---

## Context

Assessment Excel is an interactive assessment platform for case-study exams and Excel test simulations. It measures participants' technical skills while recording how they work, accurately, securely and auditable by administrators.

## My role

Full-Stack Developer Intern. This was my first project after joining the team.

## What I built

- Fixed **build errors** and **ESLint errors**.
- A **test timer** that tracks how long each participant takes.
- A new **status column** in the Excel export.
- Reworked the **results page**: status fixes, sorting, filtering, and **export to PDF & Excel**.

## Technical highlights

- **Broken Excel export.** The generated Excel files were corrupt; I fixed the generation so psychometric results export reliably to both Excel and PDF.
