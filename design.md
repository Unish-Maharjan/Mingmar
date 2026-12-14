# Deutsch Mingmar — Design System

Version: 1.0  
Project: Website Redesign  
Framework: Next.js, TypeScript, Tailwind CSS

---

# 1. Brand & Design Philosophy

## Brand Identity

Deutsch Mingmar is a Nepal-based trekking, expedition and adventure travel company.

The website should communicate:

- Himalayan expertise
- Authentic local experiences
- Safety and reliability
- Adventure and exploration
- Professional service
- Personal connections

## Design Direction

Hybrid: Premium + Modern Minimalism + Adventure.

The design should feel:
- Premium without being overly luxurious.
- Adventurous without looking cluttered.
- Modern without losing its Himalayan identity.
- Minimal without appearing empty.
- Professional without feeling corporate.

## Core Principle

Premium in presentation. Simple in usability. Adventurous in personality.

---

# 2. Color System

The Deutsch Mingmar brand uses a minimal, high-contrast color palette built around Golden Yellow, Charcoal Black and neutral surfaces.

## Official Brand Colors

| Token | Hex | Usage |
|---|---|---|
| Golden Yellow | #F5B700 | Primary accent, highlights, CTAs |
| Charcoal Black | #1C1C1C | Primary text, dark backgrounds |
| Cream White | #FFF8E6 | Main backgrounds, cards |
| Cream White | #FFF8E6 | Secondary backgrounds, sections |
| Muted Grey | #666666 | Descriptions, secondary text |
| Border Grey | #E5E5E5 | Borders, dividers, separators |

## Color Usage Rules

### Golden Yellow — #F5B700
- Use for primary CTA backgrounds.
- Highlight important information.
- Use for selected navigation states.
- Apply to small decorative accents.
- Avoid using it as a large background across every section.

### Charcoal Black — #1C1C1C
- Primary heading and body text.
- Navigation text.
- Dark footer backgrounds.
- Important interface elements.

### Cream White — #FFF8E6
- Main page background.
- Cards and content surfaces.
- Forms and informational sections.

### Cream White — #FFF8E6
- Alternate section backgrounds.
- Secondary content areas.
- Subtle visual separation.

### Muted Grey — #666666
- Supporting descriptions.
- Secondary labels.
- Less prominent information.

### Border Grey — #E5E5E5
- Card borders.
- Form outlines.
- Dividers and separators.

## Color Restrictions

- Do not introduce additional brand colors.
- Avoid unnecessary gradients.
- Do not use yellow for long paragraphs or large amounts of text.
- Maintain accessible text contrast.
- Prefer charcoal text on yellow backgrounds.
- Use white text on charcoal backgrounds.
- Use the palette consistently across every page.



# 3. Typography System

## Font Direction

Primary heading: Manrope  
Body: Inter  
Optional editorial accent: Lora

Use the existing project fonts if they are already established and suitable.

## Typography Hierarchy

| Element | Desktop | Mobile |
|---|---|---|
| H1 | 56–72px | 36–44px |
| H2 | 40–48px | 30–36px |
| H3 | 24–30px | 21–25px |
| H4 | 18–22px | 18–20px |
| Body | 16–18px | 15–16px |
| Caption | 13–14px | 12–13px |

## Typography Rules

- Use clear heading hierarchy.
- Avoid excessive uppercase text.
- Use uppercase sparingly for labels.
- Maintain readable line heights.
- Avoid using too many font weights.
- Keep body text comfortable to read.

---

# 4. Layout & Spacing System

## Container

Maximum content width: 1280px.

Use consistent horizontal padding:
- Desktop: 64px
- Tablet: 32px
- Mobile: 20px

## Spacing Scale

| Token | Value |
|---|---|
| 2XS | 4px |
| XS | 8px |
| SM | 12px |
| MD | 16px |
| LG | 24px |
| XL | 32px |
| 2XL | 48px |
| 3XL | 64px |
| 4XL | 96px |

## Layout Rules

- Maintain consistent container widths.
- Use predictable section spacing.
- Avoid unnecessary nested containers.
- Prefer CSS Grid and Flexbox.
- Keep content aligned to a consistent layout grid.
- Avoid arbitrary margins and padding.

---

# 5. Component Design Standards

## Buttons

Primary:
- Primary brand background.
- White text.
- Consistent height and padding.
- Subtle hover transition.

Secondary:
- Transparent or light background.
- Brand-colored text.
- Subtle border.

Avoid excessive pill-shaped buttons.

## Cards

- Consistent image ratios within each card category.
- Consistent internal spacing.
- Minimal borders.
- Subtle hover effects.
- Clear content hierarchy.

Avoid excessive shadows and unnecessary decoration.

## Trek Cards

Every trek card should prioritize:

- Trek image
- Trek name
- Duration
- Maximum altitude
- Difficulty
- Starting price
- Relevant CTA

## Expedition Cards

Prioritize:
- Expedition name
- Mountain or peak
- Elevation
- Duration
- Difficulty
- Starting price or inquiry CTA

## Activity Cards

Prioritize:
- Activity image
- Activity name
- Location
- Duration
- Relevant information
- CTA

Do not force trekking-specific metadata onto unrelated activities.

## Section Headings

Maintain consistent:
- Heading hierarchy
- Maximum text width
- Description spacing
- Alignment conventions

Not every section needs an eyebrow label.

---

# 6. Photography & Image Direction

Photography is a major part of the brand identity.

## Image Style

Prioritize:
- Authentic Himalayan landscapes.
- Real trekking experiences.
- Local villages and cultures.
- Guides and expedition teams.
- Authentic adventure photography.
- Natural lighting and realistic colors.

## Image Rules

- Avoid excessive image filters.
- Avoid inconsistent color grading.
- Use appropriate image aspect ratios.
- Avoid stretching images.
- Use optimized WebP or AVIF assets.
- Apply consistent image treatments.
- Use meaningful alt text.

Hero images should feel cinematic without sacrificing text readability.

---

# 7. Navigation & Interaction

## Header

- Clean navigation hierarchy.
- Consistent spacing between navigation links.
- Clear dropdown behavior.
- Responsive mobile navigation.
- Visible primary inquiry CTA.

## Dropdowns

- Smooth opening and closing transitions.
- Avoid instant visibility changes.
- Maintain consistent animation timing.
- Support keyboard navigation.
- Avoid unnecessary decorative effects.

## Micro-interactions

- Consistent hover behavior.
- Clear focus states.
- Subtle button transitions.
- Predictable accordion behavior.
- Avoid excessive movement.

---

# 8. Animation System

Animations should improve the experience rather than distract from content.

## Recommended Durations

| Interaction | Duration |
|---|---|
| Button hover | 150–200ms |
| Navigation hover | 180–250ms |
| Dropdown | 200–300ms |
| Card hover | 250–350ms |
| Section reveal | 500–800ms |
| Page transition | 300–500ms |

## Animation Rules

- Prefer subtle movement.
- Avoid unnecessary animation on every element.
- Use GSAP only when it adds meaningful value.
- Respect prefers-reduced-motion.
- Clean up animation instances.
- Avoid layout shifts during animations.

---

# 9. Responsive Design

All components must work across:

- Large desktop
- Standard desktop
- Tablet
- Mobile

## Responsive Rules

- Use fluid typography where appropriate.
- Adapt grids to available width.
- Avoid horizontal overflow.
- Maintain readable text sizes.
- Reconsider image crops on mobile.
- Simplify navigation on smaller screens.
- Keep inquiry actions accessible.

Mobile should be designed intentionally, not treated as a compressed desktop layout.

---

# 10. Conversion & UX Principles

The website serves international travelers.

Prioritize:

- Easy trek discovery.
- Transparent package information.
- Clear pricing.
- Duration and difficulty visibility.
- Available departure information.
- Trust and company credentials.
- Clear inquiry options.
- Accessible contact information.

Every major package page should have an obvious inquiry or booking action.

Avoid unnecessary popups and intrusive conversion elements.

Never fabricate prices, availability, customer reviews, certifications or company statistics.

---

# 11. Accessibility

- Use semantic HTML.
- Maintain sufficient color contrast.
- Provide visible keyboard focus.
- Add descriptive image alt text.
- Label form fields correctly.
- Ensure keyboard-accessible dropdowns.
- Support reduced motion.
- Use accessible interactive controls.

---

# 12. Design Restrictions

AI coding agents must follow these rules:

1. Never introduce new colors without justification.
2. Never introduce new fonts without approval.
3. Never create duplicate components.
4. Never randomly change spacing values.
5. Never redesign existing components while implementing unrelated features.
6. Avoid excessive gradients, shadows and blur effects.
7. Avoid unnecessary rounded containers.
8. Avoid excessive animation.
9. Avoid unnecessary dependencies.
10. Prioritize maintainability and visual consistency.

---

# 13. Design Consistency Principle

Every page must feel like part of the same brand.

Individual sections may have different layouts, but must follow the same:

- Color system
- Typography
- Spacing
- Container rules
- Component styling
- Interaction patterns
- Responsive behavior

Before introducing a new design pattern, check whether an existing pattern can be reused.

---

# Final Design Principle

Build a recognizable Himalayan adventure brand, not a collection of unrelated attractive sections.

Consistency, clarity, authenticity and usability take priority over decorative complexity.