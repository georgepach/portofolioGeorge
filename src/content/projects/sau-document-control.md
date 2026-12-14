---
title: SAU Document Control
draft: true
group: internship
org: PT Siaga Abdi Utama
category: Approval Workflow
summary: A 3-level Maker–Checker–Signer document workflow with role-based access and a native HTML document editor, shipped to production.
year: "2026" # TODO: exact months
role: Full-Stack Developer Intern
tech: [Next.js, Go, Echo v4, RBAC, OWASP]
confidential: true
cover: ../../assets/projects/sau-document-control/cover.png
gallery:
  - { src: ../../assets/projects/sau-document-control/01.png, alt: Team workspace with recent and shared documents }
  - { src: ../../assets/projects/sau-document-control/02.png, alt: Rich-text document editor with tables and publishing }
order: 4
---

## Context

SAU Document Control is a collaborative workspace for plans, documents and team notes that need to be reviewed and approved before they are final.

## My role

Full-Stack Developer Intern on the workflow, access control and editor.

## What I built

- A **3-level Maker–Checker–Signer workflow** with role-based access.
- **Approval-state mapping** that fixed **blocked template reuse**.
- **XSS hardening** of the rich-text editor with OWASP-aligned sanitization.
- **Shipped the app to production.**

## Technical highlights

- **Three approval layers, validated per requirement.** Each level (maker, checker, signer) has its own rules, validated against what users actually required.
- **Native HTML document editor.** Built the editor on native HTML — headings, tables, formatting — instead of relying on an external document tool.

## Outcome

<!-- TODO -->
