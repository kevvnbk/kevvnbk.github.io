# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- **Academic readers** (professors, PIs, admissions committees) evaluating Minyoung (Kevin) Baek for research positions and graduate study in computational social science and AI. They mostly arrive on the English version.
- **Korean employers and recruiters** evaluating him for AI/ML jobs. They mostly arrive on the Korean version, often from a job application.

## Product Purpose

A personal academic and professional portfolio for Minyoung (Kevin) Baek, a Korea University undergraduate (Business Administration + Computer Science, GPA 4.25/4.5, graduating Feb 2027) and research assistant at the University of Washington's Social Futures Lab.

Success differs by language:

- **English:** the visitor leaves understanding his research agenda: how AI and online platforms shape public discourse and trust, and how communities can govern the systems that mediate their lives.
- **Korean:** the visitor leaves convinced of his technical skill: ML projects, competition results, measurable outcomes, and the stack he works in.

## Positioning

A researcher who is also a strong ML engineer: social-science questions (framing, polarization, community governance) backed by hands-on model work (steering vectors, SMoE pruning, CLIP fine-tuning, deployed services) and competition wins.

## Operating Context

- Visitors usually come from an application, an email, or a CV link, and they skim fast.
- The site is bilingual. A toggle switches between English and Korean in place, and the visitor's choice is remembered. The toggle must be a two-option switch where both languages are visible at once.

## Capabilities and Constraints

- Static HTML/CSS/JS hosted on GitHub Pages; no build step.
- English copy lives in `index.html`; Korean copy lives in `js/i18n.js`, keyed by `data-i18n` attributes.
- Light and dark themes exist and should be kept.
- Sections: hero, about, research experience, projects, education, contact.

## Evidence on Hand

- Profile photo: `assets/images/profile_photo.png`.
- Resume PDF: `assets/docs/Minyoung_Baek_Resume.pdf`.
- Real results: +4%p accuracy (steering vector RAG), Spearman's ρ 0.200 → 0.214 (AIKUThon, 1st place), experts 128 → 112 and 8 → 6 active (Samsung AI Challenge, top 5 nationally), RE:ALThon grand prize, WearForecast deployed (~4,000 image–caption pairs).
- No publications, testimonials, or project images yet; do not fabricate them.

## Product Principles

1. Both languages use the same section order (About, Research, Projects, Skills, Education, Contact) and carry the same facts; the Korean copy leans toward technical and applied framing.
2. Every claim is concrete and measurable; no vague self-description.
3. A skimming reader should get who he is, what he studies, and how to reach him within one screen.
4. Bilingual parity: Korean is a first-class version, not an afterthought.

## Brand Commitments

- Plain and modern, not extravagant or quirky (owner's stated preference, 2026-12-17). The visual direction is the category standard for a personal academic/professional homepage, executed at full craft.
- Quality bar: Brittany Chiang's portfolio (v4) for craft level and polish, not as a look to copy.
