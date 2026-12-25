# Zeineddin Ahmad Bachtiar — Portfolio
Personal portfolio website showcasing selected work across software engineering, data analytics, IoT systems, and business operations.

**Live Website:** [https://zeineddin-bachtiar.vercel.app](https://zeineddin-bachtiar.vercel.app)

## Overview
The portfolio brings together professional experience, technical skills, leadership experience, and selected project case studies.

It includes dedicated project detail pages, application screenshots, source-code links, and interactive dashboards for selected data analysis projects.

## Featured Projects

- **StockFlow** — Full-stack inventory and order management system built with React, TypeScript, Express, and PostgreSQL.
- **E-Commerce Delivery & Satisfaction Analysis** — Descriptive analysis of 113,314 joined order-item records from Brazil's Olist marketplace. The original source dataset contains 99,441 orders; the joined dataset contains 113,314 order-item rows and 98,666 unique `order_id` values.
- **Electric Vehicle Market Analysis** — Country-level EV adoption analysis and interactive dashboard covering 2019–2023.
- **IoT Machine Life Monitoring System** — ESP32-based machine monitoring solution using an Omron sensor and a web dashboard.
- **Google Maps Review Crawler** — Python-based review collection and sentiment analysis covering five major malls in Surabaya.

## Technology Stack

- **Framework:** Next.js 16 (Pages Router), React 19
- **Languages:** JavaScript
- **Styling:** Tailwind CSS 3, CSS, inline styling
- **Visualization:** Chart.js
- **Icons:** React Icons
- **Package Manager:** pnpm

## Getting Started

### Prerequisites

- Node.js 20.19+, 22.13+, or 24+
- pnpm 11+

### Installation
Clone the repository and install its dependencies:

```
git clone https://github.com/zeineddinbachtiar/Portfolio_Website.git
cd Portfolio_Website
pnpm install
```

### Development
Start the local development server:

```
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) to view the website.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint 10 checks |

## Project Structure

```
components/
  dashboard/       Interactive project dashboards
  ...              Homepage sections and reusable components

pages/
  projects/
    [slug].js      Dynamic project detail pages
  ...              Next.js pages and routes

public/
  assets/          Images and project visuals

styles/
  globals.css      Global styles
```

## Deployment
The portfolio is deployed on Vercel. The application uses the standard Next.js build process.

Production build command:

```
pnpm build
```
