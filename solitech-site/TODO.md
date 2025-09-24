# Solitech Solutions Website — Implementation TODO

Stack: Next.js (App Router, TypeScript) + TailwindCSS v4

Status Legend:
- [ ] Pending
- [x] Done
- [~] In Progress

## 1) Branding, Fonts, Metadata
- [x] Replace Geist fonts with Inter (base) + Orbitron (logo/headings) in src/app/layout.tsx
- [x] Update metadata: title "Solitech Solutions — AI, Websites, and SaaS" and description per brief
- [x] Set body classes for dark theme base (antialiased, dark background)

## 2) Global Theme & Utilities (Tailwind v4)
- [x] Define dark-theme tokens in src/app/globals.css via @theme inline:
  - Colors: background (#0a0b10), foreground (#e6e7ff), neon-blue (#5bd6ff), neon-violet (#9b5cff), accent-cyan, accent-pink
  - Glow/shadow tokens, radii, container widths
- [x] Add utility classes:
  - .glass (glassmorphism: backdrop-blur, bg-white/5, border-white/10)
  - .neon-text, .neon-border (glow effects)
  - .btn-primary (neon gradient glow), .btn-secondary (outline)
  - .card (hover translate/scale)
  - .ai-grid animated background

## 3) Reusable Components (src/components)
- [x] Header (sticky glass, Orbitron logo "Solitech Solutions", nav: Services, Process, Projects, Learn, Contact, CTA "Start Your Project")
- [x] Footer (neon hover links, © 2025 Solitech Solutions)
- [x] Hero (headline, subheadline, CTAs: Schedule a Call primary, Explore Services secondary; animated background)
- [x] Capabilities (3 service cards + Learn More links)
- [x] HowWeWork (timeline Discover → Design → Build → Scale + Learn More links)
- [x] ProjectsGrid (3–4 case studies with problem → solution → result + Read Full Case Study)
- [x] LearningHub (3 blog previews linking to full pages)
- [x] CTASection ("Ready to build the future of your business?" + CTAs)

## 4) Routing and Pages (App Router)
- [x] Home page: src/app/page.tsx composing all sections
- [ ] Services:
  - [x] src/app/services/page.tsx (overview)
  - [x] src/app/services/websites/page.tsx
  - [x] src/app/services/automations/page.tsx
  - [x] src/app/services/saas/page.tsx
- [ ] Process:
  - [x] src/app/process/page.tsx (overview timeline)
  - [x] src/app/process/discover/page.tsx
  - [x] src/app/process/design/page.tsx
  - [x] src/app/process/build/page.tsx
  - [x] src/app/process/scale/page.tsx
- [ ] Projects:
  - [x] src/app/projects/page.tsx (grid)
  - [x] src/app/projects/smart-inventory-tracker/page.tsx
  - [x] src/app/projects/booking-automation-saas/page.tsx
  - [x] src/app/projects/custom-ecommerce-ai/page.tsx
- [ ] Learn (Blog):
  - [x] src/app/learn/page.tsx (previews)
  - [x] src/app/learn/ai-automations-save-time/page.tsx
  - [x] src/app/learn/nextjs-vs-traditional/page.tsx
  - [x] src/app/learn/saas-recurring-revenue/page.tsx
- [ ] Contact:
  - [x] src/app/contact/page.tsx with client-side form stub and prominent "Schedule a Call" (link to /contact)

## 5) Real Content
- [x] Fill service pages with real examples and stack references (Next.js, Tailwind, Shopify, Zapier, OpenAI, HubSpot, APIs)
- [x] Write case studies with realistic problem → solution → results (include tangible KPIs)
- [x] Write blog articles with structured headings and scannable content

## 6) Polish & UX
- [x] Responsive layouts and accessible color contrast in dark mode
- [x] Sticky header behavior and smooth anchors
- [x] Hover micro-interactions (scale, glow, shadows)
- [ ] SEO metadata and placeholder social image (OG)

## 7) Verification
- [ ] npm run dev and verify routes and visuals
- [ ] Adjust spacing, typography, and effects after review

## Notes
- Scheduling link: not provided — set "Schedule a Call" to /contact
- Logo treatment: default to text-only Orbitron for now; can replace with simple SVG mark later if provided
