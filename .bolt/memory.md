# Project memory

## Product intent & audience

- Female B.Tech student's portfolio site; recruiters/peers as audience.
- Rebuilt as a Vite + React SPA (starter was blank); content built with polished placeholders — real name/links pending user replacement.
- Sections: hero, navbar, about, skills, projects (with category filtering), education, achievements, experience, contact (working form), footer.
- Contact form persists messages to a database (Supabase skill used).

## Brand personality & voice

- Luxury feminine editorial + modern technology; elegant, premium, sophisticated — explicitly NOT fashion/cosmetics.
- Experience section framed honestly as early-career learning.

## Visual design & UX direction

- Palette: warm ivory canvas; dusty rose, champagne, soft lavender, muted blush accents; deep plum text and a dark plum contact section.
- Typography: Fraunces (editorial serif headlines) + Outfit (clean sans-serif); oversized editorial composition, controlled line breaks.
- Components: rounded refined frames; varied project card proportions (featured = wider); minimal tech badges; fine timeline for education.
- Motion system: staggered mask-reveal hero headline; scroll-triggered reveals (upward + opacity, staggered, clip reveals on images); floating decorative elements; scroll-indicator; smooth filter transitions.
- Hover: 3D pointer tilt on cards, pointer-following spotlight, image zoom with controlled overflow, icon tilt on skill cards, animated underlines; custom cursor-following glow on desktop.
- Navbar: blurred translucent on scroll, active-section indicator, animated underlines, staggered mobile menu.
- Accessibility/perf: reduced-motion respected; touch devices get touch feedback, no tilt/magnetic effects; reduced parallax on mobile; GPU-friendly transform/opacity animations.
- Avoided: excessive pink, glassmorphism overload, generic card grids, exaggerated glow/rotation.

## Decisions, constraints & rationale

- Stack follows `.bolt/prompt` global instructions (Tailwind, lucide-react, `@/` alias) — see prompt for details; animation approach: lightweight CSS transitions + scroll-triggered motion (GSAP ScrollTrigger / Framer Motion where appropriate).
- Build and TypeScript checks pass.

## Open questions & assumptions

- User's real name, links, and biographical details still need to be swapped in (currently polished placeholders).
- Exact database provider/schema for contact messages may need confirmation (Supabase assumed from DB skill).