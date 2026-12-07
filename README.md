# Ace Magbanua - Portfolio Website

Personal portfolio website of **Ace Nathaniel Y. Magbanua** (BS Information Technology, 3rd Year, Caraga State University - Main Campus, CCIS).
Built for **IT 110 - Web Systems and Technologies**.

**Live site:** https://ace-magbanua.vercel.app/  <!-- EDIT HERE -->
**Repository:** https://github.com/Acenathmagz05/Portfolio.git  <!-- EDIT HERE -->

## Sections
Home, About (About Me, Skills, Experience, Education), Projects (Graphic Design and Front-End and Systems), Services, Certificates, Contacts.

## Features
- Fixed **sidebar navigation** on desktop; top bar with a slide-in menu on phones and tablets
- **Light and dark mode** toggle (remembers the visitor's choice)
- Project category filter and image lightbox (projects and certificates)
- Contact form with validation that opens the visitor's email app (`mailto:`)
- Animated skill bars and timelines
- Responsive from 360 px to 1920 px

## Technologies
- HTML5 (semantic structure)
- CSS3 (Flexbox, Grid, media queries, container queries, CSS variables)
- Vanilla JavaScript
- Git, GitHub, Vercel

## Folder structure
```
portfolio/
├── index.html
├── css/
│   ├── style.css              (lists all the other stylesheets)
│   ├── base/                  variables.css, reset.css
│   ├── layout/                sidebar.css, sections.css, footer.css
│   ├── components/            buttons.css, theme-toggle.css, cards.css,
│   │                          skills.css, timeline.css, lightbox.css
│   ├── sections/              hero.css, about.css, projects.css, services.css,
│   │                          certificates.css, contacts.css, cta-banner.css
│   ├── effects/               aurora-background.css
│   └── responsive/            container-queries.css, media-queries.css,
│                              reduced-motion.css
├── js/
│   ├── core/                  footer-year.js
│   ├── layout/                mobile-menu.js, active-nav-link.js
│   └── features/              skill-bars.js, project-filter.js, lightbox.js,
│                              contact-form.js, theme-toggle.js
├── images/
│   └── icons/
├── README.md
└── .gitignore
```

## Run locally
Open `index.html` in a browser, or use the **Live Server** extension in VS Code (right-click `index.html` > Open with Live Server).

## Color palette

| Role | Dark mode | Light mode |
|------|-----------|------------|
| Background | `#0B1B28` | `#F8FAFC` |
| Primary | `#3B82F6` | `#2563EB` |
| Text | `#FFFFFF` | `#0B1B28` |
| Secondary text | `#94A3B8` | `#475569` |
| Cards | `#1E293B` | `#FFFFFF` |

## Author
Ace Magbanua - acenathaniel.magbanua@gmail.com
