# ZenX Security — Digital Cybersecurity Platform

> **Secure. Test. Strengthen.**  
> An independent cybersecurity brand delivering professional penetration testing, web application security reviews, practical advisory, technical research, and cybersecurity education.

---

## 🚀 Overview

**ZenX Security** is a production-ready, full-stack cybersecurity services website and digital business platform. Built with Next.js 14 App Router, TypeScript, and Tailwind CSS, it offers a dark-themed cyber aesthetic with neon lime accents, terminal-inspired details, interactive tools, and production-grade security architecture.

---

## 🎨 Design System

| Element | Specification | Hex / Value |
| :--- | :--- | :--- |
| **Primary Background** | Dark Carbon | `#080A0C` |
| **Secondary Background** | Elevated Dark | `#101418` |
| **Card Background** | Deep Container | `#14191C` |
| **Borders** | Subtle Slate | `#242B2E` |
| **Primary Accent** | ZenX Neon Lime | `#B7FF3C` |
| **Secondary Accent** | Emerald / Mint | `#35D49A` |
| **Danger / Critical** | Risk Red | `#FF5F65` |
| **Typography** | Sans / Heading / Mono | Inter / Space Grotesk / JetBrains Mono |

---

## 📁 Website Pages & Architecture

1. **Home (`/`)** — Hero with interactive security telemetry visual, capability strip, 6 core service cards, 6-phase methodology preview, interactive terminal simulator, sample report callout, Zen Academy preview, and scoping CTA.
2. **Services Hub (`/services`)** — Complete overview of all cybersecurity capabilities, deliverables, and zero-downtime commitment.
3. **Penetration Testing (`/services/penetration-testing`)** — Scoped, permission-based testing across web apps, APIs, networks, and configurations with 6-phase workflow visualization.
4. **Web Application Security (`/services/web-application-security`)** — OWASP-aligned security reviews, 4-tier architecture breakdown, and common risk areas breakdown.
5. **Network Security (`/services/network-security`)** — Perimeter exposure analysis, reachable service audits, and protected topology visualization.
6. **Security Consulting (`/services/security-consulting`)** — 5-step roadmap from confusion to clarity, small business security roadmaps, and policy guidance.
7. **IT Support (`/services/it-support`)** — Practical non-security technical services: Windows troubleshooting, software configuration, system optimization, and network setup.
8. **ZenX Labs (`/labs`)** — Research division featuring the live interactive terminal emulator, Python tools, and vulnerability simulations.
9. **Portfolio & Case Studies (`/projects` & `/projects/[slug]`)** — Real-time filterable lab projects clearly marked `LAB PROJECT — EDUCATIONAL ENVIRONMENT`.
10. **Zen Academy (`/academy`)** — Technical education division featuring 5 foundational courses, topic breakdowns, and an interactive course enrollment modal.
11. **Security Insights / Blog (`/blog` & `/blog/[slug]`)** — Real-time searchable and category-filtered cybersecurity blog with rich technical breakdowns.
12. **Sample Assessment Report (`/sample-report`)** — Complete interactive demonstration of an executive assessment report with CVSS v3.1 scoring, evidence, code remediation, and PDF print export.
13. **About ZenX (`/about`)** — Mission, approach, 6 core values, and editable founder profile without fabricated credentials.
14. **Contact (`/contact`)** — Validated contact form, direct email, WhatsApp button, and LinkedIn dispatch.
15. **Request a Security Assessment (`/assessment`)** — Multi-field scoping form with mandatory ownership authorization confirmation gate.
16. **Privacy Policy (`/privacy`)** — Strict client confidentiality, data handling, and encryption policies.
17. **Terms of Service (`/terms`)** — Rules of engagement, written authorization enforcement, and prohibition of unauthorized testing.
18. **Admin CMS & Management Console (`/admin`)** — Protected dashboard for managing enquiries, scoping requests, blog posts, projects, courses, and site configuration.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS with custom cyber tokens & glow effects
- **Icons:** Lucide React
- **Database & Backend:** Supabase (PostgreSQL with Row Level Security) + Built-in Local Persistence Fallback
- **Email:** Resend API integration (configurable)
- **Deployment:** Vercel, Docker, or Node.js VPS

---

## ⚙️ Environment Variables

Create `.env.local` in the root directory (refer to `.env.example`):

```bash
# Next.js App URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Admin Access Token (Protects /admin console)
ADMIN_SECRET_KEY=zenx-admin-secure-2025

# Supabase Database (Optional for testing, fully wired for production)
NEXT_PUBLIC_SUPABASE_URL=https://vouuhmgpaewmfbexxkxz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_secret_key_here 

# Transactional Email Alerts (Optional)
RESEND_API_KEY=your_resend_api_key_here
BUSINESS_ALERT_EMAIL=contact@zenxsecurity.com
```

> **Dual Storage Architecture:** If Supabase keys are not provided, ZenX Security automatically utilizes built-in server-side persistent storage. When Supabase keys are added, form submissions and admin mutations seamlessly synchronize with your database.

---

## 🗄️ Supabase Database Setup

To initialize your PostgreSQL tables, indexes, and Row Level Security (RLS) policies:

1. Open your [Supabase Dashboard](https://supabase.com).
2. Navigate to the **SQL Editor**.
3. Open and paste the contents of `supabase/schema.sql`.
4. Click **Run**.
5. Copy your project URL and keys into your `.env.local` or hosting provider environment variables.

---

## 🔒 Security & Compliance Architecture

- **Mandatory Authorization Gate:** The assessment scoping form enforces an explicit checkbox: *"I confirm that I am the owner of the systems listed above or have authority to request security testing of those systems."* Requests without authorization are strictly rejected with HTTP 400.
- **Zero Automated Attacks:** Forms never trigger unsolicited network scanning or live exploits.
- **Row Level Security (RLS):** Public users can only insert inquiries and read published blogs/projects. All admin access requires service-role authentication or session verification.
- **Lab Environment Transparency:** All portfolio demonstrations and sample reports are labeled as `LAB PROJECT — EDUCATIONAL ENVIRONMENT` to distinguish research from client engagements.

---

## 🖥️ Getting Started

### Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```
// hh

### Accessing the Admin Console
1. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin)
2. Enter the default security key: `zenx-admin-secure-2025`
3. View inquiries, manage assessment scopes, create blog posts, and configure site settings.
