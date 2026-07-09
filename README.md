# Nimbus Flow — Interactive SaaS Landing Page & Product Experience Platform

A production-style marketing site for **Nimbus Flow**, a fictional workflow-automation
SaaS product. Built to satisfy the "Interactive SaaS Landing Page & Product Experience
Platform" brief: hero, product showcase, pricing, comparison table, testimonials, FAQ,
blog preview, contact form, and a full set of interactive UI components — all in one
dependency-free file.

## Tech stack

- **HTML5 / CSS3** — no framework, hand-rolled design-token system (CSS variables)
- **Vanilla JavaScript (ES6)** — no build step, no external JS libraries
- **Google Fonts** — Space Grotesk (display), Inter (body), IBM Plex Mono (data/labels)
- Canvas API for the hero's ambient particle background (no animation library needed)

This was a deliberate choice over React/Tailwind/Framer Motion: it keeps the deliverable
a single file that opens directly in a browser with zero install step, while still
demonstrating the same UI/UX, animation, and accessibility skills the brief asks for.
Everything here maps cleanly onto components if you later port it into React/Next.js
(see "Porting to a component framework" below).

## Design concept

- **Palette** — ink navy background (`#0B0E14`), warm amber accent (`#FFB347`) for
  primary actions, soft periwinteric blue (`#7C9EFF`) for secondary emphasis, green for
  success/positive states. A light theme is included via `data-theme="light"` on `<html>`.
- **Type** — Space Grotesk for headings (technical, geometric, matches an automation
  product), Inter for body copy, IBM Plex Mono for stats, code snippets, and labels.
- **Signature element** — the product tour is built around Nimbus Flow's real mechanic:
  every automation is a **Trigger → Action → Condition → Output** sequence. That same
  four-step shape reappears in the hero mockup, the tabbed product section, and the
  pulsing "flow line" animation — so the one numbered sequence in the design (01–04)
  is numbered because the underlying product genuinely runs in that order.

## Features implemented

**Sections**
- Hero with animated headline, dual CTAs, live "flow" product preview, ambient canvas background
- Trusted-by logo strip
- Product showcase — 4-stage interactive tabs + 3 supporting feature cards with hover motion
- Animated stat counters (count up on scroll into view)
- Pricing — monthly/yearly toggle with live price + billing-note updates, "Most popular" plan
- Full feature comparison table with collapsible groups (Core / Security / Support)
- Testimonial carousel — auto-advance, manual arrows, dot navigation, ratings
- FAQ accordion with live search/filter
- Blog preview grid with categories, opening full posts **in-page** (no separate files, no page reload — see "Blog navigation" below)
- Contact form with real client-side validation, inline errors, and success/error states
- Footer with sitemap links and social icons

**Interactive / cross-cutting components**
- Dark/light mode toggle
- Sticky glassmorphism navigation with mobile menu
- Scroll progress bar
- Back-to-top button
- Scroll-triggered reveal animations (`IntersectionObserver`)
- Skeleton/loading screen on first paint
- `prefers-reduced-motion` respected (disables decorative motion)
- Semantic HTML, visible keyboard focus states, `aria-label`s on icon-only controls
- Responsive from desktop → laptop → tablet → mobile (breakpoints at 960px / 720px)

**Note on the contact form:** it is fully validated on the client but has no backend —
submitting shows a real success/error state after a short simulated delay. Wire the
`fetch()` call in the `submit` handler up to your API/email service to make it live.

## Blog navigation

The three blog posts are **not separate HTML files**. Their content lives in `<template>`
tags inside `index.html`, and clicking "Read more" opens a full-screen in-page article
view via JavaScript (`openPost()` / `closePost()`), with the URL updating to something
like `index.html#post=fourstep` so a post can be deep-linked or shared, and the back
button/Escape key close it again. This was a deliberate choice: a genuinely separate
`blog/post.html` file breaks the moment the deck is previewed as a single file (e.g. in
a sandboxed preview, or if someone downloads just `index.html` on its own) — keeping
everything in one file means every link always works, with zero server or routing setup.

## Deploying

- **GitHub Pages** — push to a repo, enable Pages on the `main` branch, root folder.

## Suggested folder structure for a GitHub submission

```
nimbus-flow-landing/
├── index.html
├── README.md
└── screenshots/
    ├── hero.png
    ├── pricing.png
    ├── blog-post.png
    ├── testimonials.png
    └── mobile.png
```

## Porting to a component framework (optional next step)

If the evaluation specifically wants React/Next.js component architecture, the natural
split is: `Nav`, `Hero`, `ProductTabs`, `FeatureCards`, `StatsCounter`, `PricingToggle`,
`PriceCard`, `ComparisonTable`, `TestimonialCarousel`, `FaqAccordion`, `BlogCard`,
`ContactForm`, `Footer`, `BackToTop`, `ScrollProgress` — each of which maps 1:1 to a
section already isolated in this file, with the design tokens in `:root` lifted
straight into a Tailwind config or CSS module.
