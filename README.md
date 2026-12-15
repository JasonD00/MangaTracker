# MangaTracker

<img width="784" height="466" alt="image" src="https://github.com/user-attachments/assets/fd560193-8ddd-431b-bb96-3068c0506f6b" />

A full-stack web application for tracking manga collections, volume ownership, reading progress, and collection statistics.

## Features

- **Series Management:** Add, update, rate (1–10), and delete manga series with cover art, author details, reading status (`READING`, `COMPLETED`, `DROPPED`, `PLANNED`), and total volume counts.
- **Volume Tracking:** Track individual volumes per series, which volumes you own and which ones you have read.
- **Collection Analytics (`mangatracker-stats`):** A standalone, framework-free Java library integrated into the backend to compute ownership percentages, reading completion rates, and missing volume gaps via `/api/series/{seriesId}/stats`.
- **Automated CI/CD:** GitHub Actions workflows run unit/integration tests against PostgreSQL and automatically deploy the backend to AWS Elastic Beanstalk and the frontend to Amazon S3.

---

## Tech Stack

<img width="705" height="479" alt="image" src="https://github.com/user-attachments/assets/f711f235-5b24-42d1-bfce-90c1bb0a26e4" />

---
- **Backend:** Java 21, Spring Boot, Spring Data JPA, Spring Boot Actuator, Maven (Multi-Module)
- **Analytics Library:** Pure Java 21 (`mangatracker-stats`)
- **Frontend:** React, Vite, Bootstrap
- **Database:** PostgreSQL
- **Cloud & DevOps:** AWS (Elastic Beanstalk, RDS PostgreSQL, S3), GitHub Actions

---

## Project Structure

```text
MangaTracker/
├── pom.xml                  # Multi-module parent Maven configuration
├── library/                 # Standalone mangatracker-stats calculation library
├── backend/                 # Spring Boot REST API & PostgreSQL integration
├── frontend/                # React + Vite web application
└── .github/workflows/       # GitHub Actions CI/CD pipelines

