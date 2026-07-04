---
name: Kinetic Discipline Desktop
colors:
  surface: '#f9f9f8'
  surface-dim: '#d9dad9'
  surface-bright: '#f9f9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f3'
  surface-container: '#edeeed'
  surface-container-high: '#e7e8e7'
  surface-container-highest: '#e1e3e2'
  on-surface: '#191c1c'
  on-surface-variant: '#404945'
  inverse-surface: '#2e3131'
  inverse-on-surface: '#f0f1f0'
  outline: '#707974'
  outline-variant: '#c0c9c3'
  surface-tint: '#376757'
  primary: '#003629'
  on-primary: '#ffffff'
  primary-container: '#1b4d3e'
  on-primary-container: '#8abda9'
  inverse-primary: '#9ed1bd'
  secondary: '#a0401f'
  on-secondary: '#ffffff'
  secondary-container: '#fe8760'
  on-secondary-container: '#732001'
  tertiary: '#00352f'
  on-tertiary: '#ffffff'
  tertiary-container: '#1e4c45'
  on-tertiary-container: '#8dbbb2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#baeed9'
  primary-fixed-dim: '#9ed1bd'
  on-primary-fixed: '#002117'
  on-primary-fixed-variant: '#1d4f40'
  secondary-fixed: '#ffdbd0'
  secondary-fixed-dim: '#ffb59e'
  on-secondary-fixed: '#3a0b00'
  on-secondary-fixed-variant: '#802909'
  tertiary-fixed: '#bcece3'
  tertiary-fixed-dim: '#a1d0c7'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#204e47'
  background: '#f9f9f8'
  on-background: '#191c1c'
  surface-variant: '#e1e3e2'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-sm:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  sidebar-width: 280px
  container-max: 1440px
  gutter: 24px
  margin-page: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system evolves the "Kinetic Discipline" aesthetic for a high-density desktop environment. It focuses on the professional practitioner—someone who treats Brazilian Jiu-Jitsu as a technical study rather than just a hobby. The personality is **premium, calm, and cerebral**, shifting from a mobile "utility" feel to a desktop "command center" for martial arts intelligence.

The visual style is **Modern Corporate with a Tonal Layering approach**. It utilizes expansive white space, structured sidebars, and refined typography to organize complex data—like technique chains and progress insights—without overwhelming the user. The goal is to evoke a sense of mental clarity and technical mastery.

## Colors

The palette is rooted in a deep "Mat Green" (Primary) and a "Clay Earth" (Secondary) to represent the grounded nature of grappling. 

- **Primary (#1B4D3E):** Used for primary actions, navigation headers, and "Position" nodes in mind maps.
- **Secondary (#A44322):** Reserved for "Technique" nodes and critical alerts, providing a high-contrast focal point against the green.
- **Tertiary (#5D8A82):** A softer teal-grey used for secondary tags, inactive states, and illustrative accents.
- **Neutral/Background:** The desktop canvas uses a very light grey-green (#F0F2F1) to reduce eye strain, while active surfaces and sidebars use pure white (#FFFFFF) to create clear elevation.

## Typography

This design system uses **Hanken Grotesk** for its clean, contemporary precision. It balances the technical nature of BJJ with high readability for long-form journal entries. **JetBrains Mono** is introduced for labels, metadata, and technical "nodes" to reinforce the feeling of a structured database or "memory map."

On desktop, we prioritize a clear hierarchy: 
- **Display and Headlines** handle page titles and major section headers.
- **Labels** (Mono) are used for "Session Summary" or "Technique Library" headers to provide a distinct "data-label" look.
- **Body** text is optimized for reading transcripts and notes with generous line heights.

## Layout & Spacing

The layout utilizes a **Fixed Sidebar / Fluid Content** model optimized for wide-screen monitors. 

1.  **Sidebar:** A permanent 280px left-hand navigation facilitates quick switching between Journals, Maps, and Insights.
2.  **Content Area:** Uses a 12-column grid. Information is grouped into "Cards" or "Panels" that can span 4, 6, or 8 columns depending on the data density (e.g., Mind Map spans 12, while Technique Lists span 6).
3.  **Rhythm:** A strict 8px-based spacing system (stack-sm/md/lg) ensures alignment across the high-density interface. 
4.  **Desktop Specifics:** At widths above 1440px, the content container centers with a maximum width to maintain readability. Between 1024px and 1440px, the grid is fully fluid.

## Elevation & Depth

Hierarchy is established through **Tonal Layering and Soft Inset Outlines** rather than heavy shadows.

- **Level 0 (Canvas):** The base background (#F0F2F1).
- **Level 1 (Panels):** Pure white surfaces with a 1px subtle border (#E2E8E5). This is used for the main content cards.
- **Level 2 (Interactive Elements):** Buttons and active input fields. Primary buttons use solid color with no shadow; secondary elements use a faint 4px blur, 2% opacity shadow to suggest clickability.
- **Mind Map Nodes:** These exist on a "virtual" plane. They use solid fills (Primary/Secondary) to pop against the white panel background, creating a clear visual path for technique flows.

## Shapes

The shape language is **Soft (0.25rem)**. This provides a disciplined, professional look that avoids the playfulness of fully rounded corners while remaining more approachable than sharp 90-degree angles.

- **Standard Elements:** Inputs, chips, and small buttons use a 4px (0.25rem) radius.
- **Containers:** Large content cards and the sidebar use an 8px (0.5rem) radius to define major layout areas.
- **Nodes:** Mind map technique blocks maintain the 4px radius for a consistent "technical block" feel.

## Components

- **Sidebar Navigation:** Top-aligned brand logo followed by vertical nav items. Active states are indicated by a Primary color left-edge border and a subtle tertiary background tint.
- **Mind Map Nodes:** Rectangular blocks with `label-caps` for the category (Position vs. Technique) and `title-sm` for the name. Connected by smooth, 2px wide paths in Neutral-Dark.
- **Technique Chips:** Small, non-pill tags (4px radius) using Tertiary backgrounds with dark text. They should be tightly packed with 8px gaps.
- **Input Fields:** Minimalist design with a 1px border. Focus states change the border to Primary. Text areas for "Notes" should use `body-md`.
- **Primary Buttons:** High-contrast Primary (#1B4D3E) with white text. Hover state is a slightly lighter tint of Primary.
- **Data Cards:** Grouping related info (like "Techniques" and "Review Next"). Use a white background, 1px subtle border, and a `label-caps` header to define the content type.