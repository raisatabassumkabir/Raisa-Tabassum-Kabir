# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers screening Raisa Tabassum Kabir for full-time software engineering roles. They arrive from a CV, LinkedIn or GitHub link, skim quickly (often on a laptop, sometimes on a phone), and need to judge within seconds whether she is a credible full-stack engineer worth interviewing, then find her projects and a way to contact or book a call.

## Product Purpose

A personal portfolio for Raisa Tabassum Kabir, software engineer based in Dhaka, Bangladesh. It exists to win interviews: show her skills, real projects and education, and make contacting her effortless. Success is a recruiter booking a call or emailing her.

## Positioning

Full-stack engineer: equal weight on Java/Spring Boot and Node/Express back ends and React front ends, with a demonstrated ability to build pixel-perfect interfaces from Figma (ByteSpace).

## Operating Context

- Visitors evaluate live projects by clicking through to deployed sites.
- Contact happens through a booking form (meeting types: Quick Chat 15 min, Project Call 30 min, Deep Dive 60 min, or a plain message) that emails her via SMTP, with Gmail/mailto fallbacks. Meetings are held on Google Meet or Zoom.
- Deployed on Vercel at https://raisa-tabassum-kabir.vercel.app.

## Capabilities and Constraints

- Next.js 16 (App Router) with Tailwind CSS 4; booking API at `app/api/contact/route.ts`.
- Email delivery requires `SMTP_USER` / `SMTP_PASS` environment variables (see `.env.example`).
- Secondary pages (`/blog`, `/news`, `/gallery`, `/videos`) exist but are not linked in navigation.

## Brand Commitments

- Always use her full name, "Raisa Tabassum Kabir". Never shorten it to "Raisa Kabir".
- Her portrait appears in the About section, not the hero.
- Do not highlight the CGPA: mention it once, as plain text in the Education section. No big numbers, stat cards or progress bars for it, and keep it out of the hero.
- Projects are presented inside device (laptop/browser) frames with a Live or Completed status badge.
- Current direction the owner approved: soft colours, not-too-bold and not-too-large type, modern yet classic. Avoid SaaS-style blue gradients and heavy neon/black looks.
- Favicon: "RK" monogram in sage-to-forest green.

## Evidence on Hand

- Education: B.Sc. in Computer Science & Engineering, Southeast University, Dhaka; CGPA 3.61 / 4.00; coursework in DSA, OOP, discrete maths, operating systems, DBMS, Java & Advanced Java.
- Projects (screenshots in `public/images/projects/`):
  - Happy Women — Android period & pregnancy tracker; pnpm monorepo with Expo/React Native client (auth, theming, i18n, paywall, tests) and Django backend sharing a typed API contract — no code link shown on the portfolio (owner request); no public store link provided
  - ByteSpace — Figma-to-code landing page (React, TypeScript, Vite, Tailwind) — live: https://byte-space-new-bay.vercel.app/
  - ThreadHaus — MERN e-commerce store — live: https://e-commerce-website-lime-eight.vercel.app/
  - Library Management System — Java, JSP/Servlets, MySQL — live: https://library-management-system-gz2u.onrender.com
  - BiyeShaddi — matchmaking web app (HTML, CSS, JavaScript, MySQL) — no live link
  - Research: Bangla Sign Language recognition dataset of 3,000+ annotated images (Python, OpenCV)
- Skills: Java, JavaScript, TypeScript, Python, HTML5, CSS3; Spring Boot, Spring Security, React, Node.js, Express, Tailwind CSS; MySQL, MongoDB, Supabase; Git/GitHub, Figma, Vite, Maven, Gradle, IntelliJ IDEA, VS Code.
- Portrait: `public/images/raisa.jpg`.
- Links: GitHub github.com/raisatabassumkabir, LinkedIn linkedin.com/in/raisa-tabassum-kabir-5898ba298, email kabirraisatabassum@gmail.com.
- No professional work experience, testimonials, client logos or metrics are on hand; do not fabricate any.

## Product Principles

1. Prove full-stack credibility fast: name, role, stack and real projects must be legible in the first scroll.
2. Real work over claims: every statement is backed by a project, link or credential that exists.
3. Effortless contact: booking a call or emailing must work on every device, with fallbacks.
4. Calm confidence: the presentation should feel professional and considered, never loud.
