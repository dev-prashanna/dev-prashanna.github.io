# Repository Report: dev-prashanna.github.io

**Author:** Prashanna Tiwari  
**Repo:** [dev-prashanna/dev-prashanna.github.io](https://github.com/dev-prashanna/dev-prashanna.github.io)  
**Date:** 2026-08-04  
**Commits:** 2 (`e108a42`, `b736f6d`)

---

## Project Overview

A personal portfolio website with a hacker/terminal aesthetic theme. Single-page application built with vanilla HTML, CSS, and JavaScript -- no frameworks or build tools.

**Live Site:** `dev-prashanna.github.io`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | JetBrains Mono, Share Tech Mono (Google Fonts) |
| Icons | Font Awesome 6.5 |
| Hosting | GitHub Pages |

---

## File Structure

```
.
├── index.html      (684 lines)  — Main HTML structure, 8 sections
├── styles.css      (1750 lines) — Full theme, responsive, animations
├── script.js       (417 lines)  — Interactivity, GitHub API, effects
├── loala.jpg                    — Profile avatar image
└── REPORT.md                    — This report
```

---

## Sections

| # | Section | Description |
|---|---------|-------------|
| 01 | Hero | Animated intro with typing effect, GitHub stats, language bar |
| 02 | About | Bio, terminal-style profile card |
| 03 | Skills | 4 categories: Languages, AI/ML, Security, Tools |
| 04 | Projects | 6 curated projects with GitHub links |
| 05 | Achievements | 5 awards (4x 1st place, 1x 2nd place) |
| 06 | Research | 6 research areas |
| 07 | Videos | 6 project video placeholders with filters |
| 08 | Contact | Email, GitHub, LinkedIn |

---

## Visual Effects

- **Matrix rain** — Canvas-based Japanese character rain background
- **Scanline overlay** — CRT-style scanline animation
- **Typing effect** — Rotating role descriptions in hero
- **Glitch hover** — RGB split glitch on project names and avatar
- **Mouse trail** — Green particle trail on cursor movement
- **Scroll animations** — IntersectionObserver-based fade-in (AOS-like)
- **Floating icons** — Animated tech icons around avatar

---

## GitHub API Integration

The site fetches live data from the GitHub API on load:

- **Stats** — repos count, total stars, total forks, followers (animated counters)
- **Language bar** — visual breakdown of repos by primary language

No authentication token used — subject to GitHub's 60 req/hr rate limit for unauthenticated requests.

---

## Responsive Design

| Breakpoint | Layout Changes |
|------------|---------------|
| ≤1024px | Single-column hero, hidden avatar, 2-col grids |
| ≤768px | Mobile nav drawer, single-column everything |
| ≤480px | Reduced padding, stacked CTAs |

---

## Projects (6 Curated)

| Project | Language | Description |
|---------|----------|-------------|
| [CYPHEX](https://github.com/dev-prashanna/CYPHEX) | C++ | CLI-only ESP32 Marauder fork for wireless security testing |
| [NEURAQUIRE](https://github.com/dev-prashanna/NEURAQUIRE) | Python | RAG-powered research assistant for academic paper analysis |
| [IMAGE_SEGMENTATION_NATERIDA](https://github.com/dev-prashanna/Image-Segmentation-Naterida) | TeX | U-Net semantic segmentation for autonomous agricultural robots |
| [SPATIAL_PERCEPTION](https://github.com/dev-prashanna/Spatial_Preception) | Jupyter | Deep learning & computer vision for autonomous robotics |
| [GUARDRAILER](https://github.com/dev-prashanna/Guardrailer) | Python | Multi-signal cascaded defense for prompt injection |
| [PROMPT_GUARDRAILS](https://github.com/dev-prashanna/PROMPT-GUARDRAILS) | Python | DeBERTa-Firewall: prompt injection & jailbreak detection |

All 6 are pinned repos on GitHub profile (except PROMPT-GUARDRAILS, added for security focus alignment).

---

## Achievements

| Event | Place | Category |
|-------|-------|----------|
| Fusion Hacks 2 | 1st | Robotics / AI |
| FounderForge International | 1st | ML / Deep Learning |
| SET Exhibition, St. Xavier's | 1st | Technology |
| KIST College SciTech | 1st | Autonomous Robotics |
| Trinity Inter-College SciTech | 2nd | Robotics |

---

## Technical Skills Profile

**Languages:** Python, C++, C, Bash, JavaScript, SQL, HTML5  
**AI/ML:** PyTorch, TensorFlow, LangChain, Jupyter, RAG Pipelines, Deep Learning  
**Security:** Kali Linux, Wireshark, Prompt Injection, Adversarial ML, Vuln Hunting, Attack Orchestration  
**Tools:** Docker, Git/GitHub, GitHub Actions, Linux, ROS, Gazebo

---

## Potential Improvements

- Add a build step for CSS/JS minification
- Implement lazy loading for the matrix canvas (performance)
- Add Open Graph meta tags for social sharing
- Add a service worker for offline support
- Replace Font Awesome CDN with self-hosted icons
- Add unit tests for JS functions
- Consider CSP headers for security
