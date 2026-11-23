# Project CLARA — Mitchell Developer HQ

**Status:** In development — homepage structure and design phase  
**Stack:** Angular 22, TypeScript, Tailwind CSS  
**Design:** Midnight Chrome

## Purpose

Build a professional developer hub that presents my background, technical skills, project portfolio, CV/résumé, and ways to contact me. The site should be clear and useful to prospective employers, recruiters, collaborators, and freelance clients.

**CLARA** stands for **Client Liaison And Recruitment Assistant**. The longer-term plan is for CLARA to answer visitors' questions about my experience and projects and help qualify enquiries. The assistant should not invent credentials, experience, or availability.

## Core site sections

- **Home:** Introduction and distinctive orbital navigation centred on CLARA.
- **Projects:** Selected work with descriptions, stack, links, and evidence of engineering decisions.
- **Résumé / Experience:** Professional background, transferable experience, qualifications, and downloadable CV when available.
- **Contact:** A clear way to get in touch for relevant opportunities.
- **Links:** GitHub, LinkedIn, LeetCode, Fiverr, and Upwork where profiles are available.

## Visual design — Midnight Chrome

| Role                  | Colour    |
| --------------------- | --------- |
| Main background       | `#080F1E` |
| Deep navy panels      | `#142238` |
| Metallic silver       | `#C0C0C0` |
| Ice silver highlights | `#E4E9F2` |
| Steel blue            | `#91A4BD` |

The interface should feel like a polished futuristic instrument panel, without sacrificing readability. Navigation hover/focus states may use a subtle moving silver/chrome reflection, but interaction must remain understandable without animation.

## Orbital homepage design

Use a **circular orbital composition** with **CLARA fixed at the centre**. Place four interactive destinations around the ring:

- Upper left — **Projects**
- Upper right — **Résumé / Experience**
- Lower left — **Links**
- Lower right — **Contact**

Initial implementation is **static**: get layout, navigation, and responsiveness working first. Add hover effects and optional orbital motion afterwards.

### Layout approach

- Orbital wrapper: Tailwind `relative`, responsive width, a sensible `max-w-*`, and `aspect-square`.
- Ring, centre, and destinations: `absolute` positions relative to the wrapper.
- CLARA centred via `top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`.
- Navigation destinations should use real Angular router links, not decorative text alone.
- Prefer data-driven navigation definitions over duplicated markup where appropriate.
- Keep CLARA stationary if adding ring rotation; maintain upright, readable link labels.

### Angular component responsibilities (planned)

| Component           | Responsibility                                                |
| ------------------- | ------------------------------------------------------------- |
| `Home`              | Homepage composition and introductory content                 |
| `OrbitalNavigation` | Orbit, four destination links, and optional orbital animation |
| `Navbar`            | Shared standard navigation across pages                       |
| `SocialLinks`       | Reusable external professional profile links/icons            |
| `ClaraAssistant`    | Future AI assistant interface and conversation controls       |

Use **Tailwind CSS** for responsive layout, spacing, typography, and basic styling; use component-scoped CSS where custom orbit movement or metallic effects would be clearer.

## Social links

| Network  | Link                                                                                                            |
| -------- | --------------------------------------------------------------------------------------------------------------- |
| GitHub   | [github.com/Mitch3012](https://github.com/Mitch3012)                                                            |
| LinkedIn | [linkedin.com/in/mitch3012jcm](https://www.linkedin.com/in/mitch3012jcm/)                                       |
| LeetCode | [leetcode.com/u/kiydHKfcBa](https://leetcode.com/u/kiydHKfcBa/)                                                 |
| Fiverr   | [fiverr.com/sellers/johnmitchell108/edit](https://www.fiverr.com/sellers/johnmitchell108/edit)                  |
| Upwork   | [upwork.com/freelancers/~01e03df25c180178cb](https://www.upwork.com/freelancers/~01e03df25c180178cb?viewMode=1) |

Store icon files under `public/icons/` and refer to them from Angular templates as `/icons/filename.svg`. External links should have descriptive accessible names, and generally use `target="_blank" rel="noopener noreferrer"` if opening a new tab.

## Accessibility, quality, and responsive requirements

- All destinations must be usable with mouse, keyboard, and touch.
- Provide visible keyboard focus indicators and sufficient colour contrast.
- Support `prefers-reduced-motion: reduce`; optional animation should not be required to navigate.
- Use semantic navigation and links; the orbital ring itself can be decorative.
- On small screens, switch to a simple, readable grid or stacked navigation rather than forcing tiny orbit controls.
- Ensure labels do not collide at typical mobile, tablet, and desktop viewport sizes.
- Use descriptive `alt` text or accessible link labels for icon-only links.
- Keep site information accurate, and verify interactions before introducing visual complexity.

## Delivery roadmap

- [x] Create Angular application and configure Tailwind CSS.
- [x] Establish the Midnight Chrome visual direction.
- [ ] Build a static responsive orbital homepage with CLARA centred.
- [ ] Link the four orbit destinations to Angular routes.
- [ ] Build or finish the shared `Navbar` and `SocialLinks` components.
- [ ] Add and test professional profile icons, including LeetCode.
- [ ] Populate projects, résumé/experience, and contact content.
- [ ] Add chrome hover/focus details.
- [ ] Add optional movement and reduced-motion fallback.
- [ ] Test desktop, tablet, mobile, keyboard navigation, and contrast.
- [ ] Design CLARA's assistant behaviour and knowledge boundaries.
- [ ] Implement assistant functionality only after privacy, security, and data-handling requirements are defined.
- [ ] Test, review, and deploy.

## Engineering approach

**Build for clarity, then polish.** Understand the requirements → implement one reliable feature → inspect and test → refactor only where useful → verify accessibility and security → deploy responsibly. Prioritise readable, maintainable code and avoid introducing animation or AI complexity before the underlying site works.
