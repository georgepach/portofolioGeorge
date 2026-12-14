---
title: Whitelist HC
draft: true
group: internship
org: PT Siaga Abdi Utama
category: Chatbot Access Management
summary: A front end for managing which phone numbers may chat with the company's bot — with Excel bulk upload and row-level validation for 10,000+ records.
year: "2026" # TODO: exact months
role: Front-End Developer Intern
tech: [Next.js, Excel parsing]
confidential: true
cover: ../../assets/projects/whitelist-hc/01.png
gallery:
  - { src: ../../assets/projects/whitelist-hc/01.png, alt: Whitelisted numbers table with search and filters (personal data redacted) }
  - { src: ../../assets/projects/whitelist-hc/02.png, alt: Excel upload dialog with a 10,000-row limit }
order: 5
---

## Context

The company runs a **chatbot** that clients reach over chat. Only **whitelisted phone numbers** are allowed to talk to it. Whitelist HC is the admin tool for managing that list — adding, editing and removing numbers one by one, or in bulk from an Excel file.

## My role

**Front-End Developer Intern** — I built the interface: the data table, search and filters, and the Excel upload flow.

## What I built

- A **whitelist table** with search, filters, edit and delete.
- An **Excel upload flow** with preview and **row-level validation** that blocks invalid entries and shows which rows failed.

## Technical highlights

- **Large data without heavy loads.** The whitelist holds 10,000+ rows; the table is paginated and each Excel import is capped at 10,000 rows, so all data stays available without errors or a slow page.

<!-- TODO: add more detail if any — server-side pagination? chunked upload? batch insert? -->

## Outcome

<!-- TODO -->
