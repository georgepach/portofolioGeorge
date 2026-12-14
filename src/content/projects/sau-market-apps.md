---
title: SAU Market Apps
draft: true
group: internship
org: PT Siaga Abdi Utama
category: Internal App Marketplace
summary: A greenfield internal app marketplace I built end-to-end — product entry, interactive catalog and an admin dashboard — with company SSO.
year: "2026" # TODO: exact months
role: Full-Stack Developer Intern (end-to-end)
tech: [Next.js, Express, JWT, SSO, PM2]
confidential: true
cover: ../../assets/projects/sau-market-apps/cover.png
gallery:
  - { src: ../../assets/projects/sau-market-apps/01.png, alt: SAU Apps Market landing page with the app catalog }
  - { src: ../../assets/projects/sau-market-apps/02.png, alt: App detail page with features and store links }
  - { src: ../../assets/projects/sau-market-apps/03.png, alt: Admin dashboard with views, downloads and app status }
order: 2
---

## Context

SAU Market Apps is a **greenfield** project: an internal marketplace for marketing and distributing PT Siaga Abdi Utama's internal products. I built it **end-to-end**, from an empty repository to deployment.

## My role

Sole developer — requirements, database and API design, frontend, backend and deployment.

## What I built

- **Product entry** for registering internal apps.
- **Interactive catalog** for browsing the available products.
- **Admin dashboard** that tracks views, downloads and app status.
- **Company SSO** replacing separate employee accounts: a one-time code exchanged for a JWT, with **no tokens in URLs**.
- Deployment with **PM2**.

## Technical highlights

- **Clean layout for any content.** Admins enter their own text and images, so every input is validated to keep cards and components looking consistent no matter what is submitted.
- **Two inputs, one flow.** Product data came from two separate forms; I merged them into a single flow and kept the state in `sessionStorage`, so nothing is lost between steps.

## Outcome

<!-- TODO: e.g. number of apps listed, users, or what it replaced. -->
