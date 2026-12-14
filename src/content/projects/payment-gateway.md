---
title: SAU Payment Gateway
draft: true
group: internship
org: PT Siaga Abdi Utama
category: Payments & Monitoring
summary: Redesigned the payment monitoring interface and closed a role-bypass hole with server-enforced RBAC.
year: "2026" # TODO: exact months
role: Full-Stack Developer Intern
tech: [RBAC, UI Redesign]
confidential: true
cover: ../../assets/projects/payment-gateway/01.png
gallery:
  - { src: ../../assets/projects/payment-gateway/01.png, alt: Payment Gateway sign-in page }
order: 6
---

## Context

SAU Payment is a web-based module for transactions and payment monitoring: it manages financial transaction traffic, validates payment data via file import, and enforces precise access authorization.

## My role

Full-Stack Developer Intern — UI redesign and access control.

## What I built

- **Redesigned** the Payment Gateway interface.
- Added **role-based views (RBAC)** so the interface adapts to each user role.
- Added new data columns. <!-- TODO: which columns, for what? -->

## Technical highlights

- **Closing a role bypass.** Users could change their role by editing values in the browser's dev tools. I implemented RBAC so roles are enforced on the server, not trusted from the client.

## Outcome

<!-- TODO -->
