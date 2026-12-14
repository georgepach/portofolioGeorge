---
title: SAU Travel
draft: true
group: internship
org: PT Siaga Abdi Utama
category: Travel Reservation Platform
summary: A corporate & public travel reservation platform that unifies flight, train and hotel booking, with an approval workflow for employee travel requests.
year: "2026" # TODO: exact months
role: Full-Stack Developer Intern
tech: [Next.js, Fastify, REST API, EJS, Puppeteer]
confidential: true
cover: ../../assets/projects/sau-travel/cover.png
gallery:
  - { src: ../../assets/projects/sau-travel/01.png, alt: SAU Travel homepage with flight / train / hotel search }
  - { src: ../../assets/projects/sau-travel/02.png, alt: Station picker with popular cities and stations }
  - { src: ../../assets/projects/sau-travel/03.png, alt: Flight search results with price and facility filters }
order: 1
---

## Context

SAU Travel is PT Siaga Abdi Utama's web application for business and leisure travel reservations. It lets employees book **flights, trains and hotels** in one place, with an internal **approval workflow** before a request is issued.

<!-- TODO: 1–2 sentences on the problem before SAU Travel (e.g. manual requests, separate vendors). -->

## My role

Full-Stack Developer Intern, working across the booking flow, approval workflow and e-ticket generation.

## What I built

- **Main reservation flow** integrated with real-time REST APIs to search flight schedules, train stations, hotel reservations and airport locations.
- **Dynamic passenger form** with identity document validation (KTP / passport) and passenger-type categorization.
- **Approval workflow** based on *master approvers* and *approver snapshots* to process employee ticket requests.
- **E-ticket engine**: EJS templates rendered to PDF on the server with Puppeteer, including a **two-page layout for round-trip flights** and a **dynamic QR code** for boarding validation.

## Technical highlights

- **One format for many providers.** Every airline, train operator and hotel provider uses its own seat and class codes. I mapped each provider's codes manually into a single internal format, following each provider's requirements, so search and booking behave the same across flights, trains and hotels.

## Outcome

<!-- TODO: impact if available — e.g. number of requests processed, time saved, launched to which users. -->
