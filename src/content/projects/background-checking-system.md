---
title: Background Checking System
draft: true
group: internship
org: PT Siaga Abdi Utama
category: Automation Pipeline
summary: Rebuilt a background-checking system that screens job candidates' social media through third-party APIs — after auditing 11 defects and 4 security risks in the old one.
year: "2026" # TODO: exact months
role: Full-Stack Developer Intern
tech: [Fastify, Next.js, MySQL, Worker queue, PRD]
confidential: true
cover: ../../assets/projects/background-checking-system/cover.png
gallery:
  - { src: ../../assets/projects/background-checking-system/01.png, alt: Dashboard with candidate counts, check activity and processing status }
  - { src: ../../assets/projects/background-checking-system/02.png, alt: New check form for candidate details and social media accounts }
order: 3
---

## Context

Before hiring, the company needs to know how a candidate presents themselves in public. This system runs that **background check**: it pulls a candidate's public **social media** — Instagram, Facebook, X, LinkedIn, TikTok — through **third-party APIs** and analyses their profiles, posts and comments into a report.

An earlier version was already running in production with **minimal documentation** and serious problems, so I **rebuilt it**. Before writing any code, I mapped how the old system actually worked.

## My role

Analyst and full-stack developer: audit, PRD, re-architecture and implementation.

## What I built

- **Audit** of the existing system: found **11 defects** and **4 security risks**.
- A **phased PRD** written before coding, splitting the work into 3 phases.
- **Re-architecture in 3 phases** into an automated pipeline with **retry and backoff**, running on a **standalone Fastify back end**.

## Technical highlights

Three parts that have to run together:

- **Backend** — validates every incoming request.
- **Worker** — the hardest part: a long-running process that handles every record coming out of the analysis model, with automatic retries (up to 3 attempts per step).
- **Frontend** — shows each candidate's live status as reported by the worker.

The analysis **model** itself had to be kept from overloading, and its output is fed back into the worker so each result can be processed further.

<!-- TODO: confirm what the "model" is (AI/LLM analysing posts?). -->

## Outcome

<!-- TODO: before vs after — e.g. manual steps removed, failure rate, processing time. -->
