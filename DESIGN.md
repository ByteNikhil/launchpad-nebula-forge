---
name: Nebula Forge
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#191c22'
  surface-container: '#1d2026'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2eb'
  on-surface-variant: '#d4c0d7'
  inverse-surface: '#e1e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#9d8ba0'
  outline-variant: '#504254'
  surface-tint: '#ebb2ff'
  primary: '#ebb2ff'
  on-primary: '#520072'
  primary-container: '#bc13fe'
  on-primary-container: '#ffffff'
  inverse-primary: '#9800d0'
  secondary: '#c3c0ff'
  on-secondary: '#1d00a5'
  secondary-container: '#3626ce'
  on-secondary-container: '#b3b1ff'
  tertiary: '#ddb7ff'
  on-tertiary: '#490080'
  tertiary-container: '#9e4aed'
  on-tertiary-container: '#ffffff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f8d8ff'
  primary-fixed-dim: '#ebb2ff'
  on-primary-fixed: '#320047'
  on-primary-fixed-variant: '#74009f'
  secondary-fixed: '#e2dfff'
  secondary-fixed-dim: '#c3c0ff'
  on-secondary-fixed: '#0f0069'
  on-secondary-fixed-variant: '#3323cc'
  tertiary-fixed: '#f0dbff'
  tertiary-fixed-dim: '#ddb7ff'
  on-tertiary-fixed: '#2c0051'
  on-tertiary-fixed-variant: '#6900b3'
  background: '#10131a'
  on-background: '#e1e2eb'
  surface-variant: '#32353c'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 24px
---

# Nebula Forge Design System

## Brand & Style

The design system is engineered for the frontier of aerospace technology. It evokes a sense of **Cosmic Precision**—combining the vast, cinematic mystery of deep space with the rigorous, data-driven accuracy of a flight command center. The target audience includes engineers, orbital logisticians, and visionary stakeholders who require high-density information presented with unwavering clarity.

The visual style is a sophisticated blend of **Glassmorphism** and **Corporate Modern**. It utilizes high-contrast surfaces, ethereal glowing accents, and ultra-crisp vector geometry to create a \"heads-up display\" (HUD) aesthetic that remains professional and scalable for complex SaaS environments.

## Colors

The palette is anchored in **Midnight Blue (#0B0E14)**, providing a void-like depth that allows interface elements to recede or advance through luminance rather than hue. The primary engine of the system is **Neon Purple (#BC13FE)**, used sparingly for critical actions, active states, and brand signatures.

**Deep Indigo** serves as a bridge between the background and active elements, while **Soft Violet** is reserved for highlights and text secondary to the primary white-on-dark hierarchy. All interactive elements should leverage the \"Glow\" variable to simulate light-emitting hardware.

## Typography

This design system utilizes a tiered typographic approach to balance technical character with utilitarian legibility. 

- **Space Grotesk** is used for headlines and display text, its geometric apertures echoing futuristic instrumentation. 
- **Inter** handles the heavy lifting for body copy and data entry, ensuring high readability even in dense layouts. 
- **JetBrains Mono** is introduced for labels, metadata, and status indicators to reinforce the system's technical, data-centric DNA.

Maintain a strict adherence to uppercase styling for labels and metadata to enhance the \"control panel\" aesthetic.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** model within a maximum container width, prioritizing breathing room to offset the density of technical data. 

- **Desktop (12 columns):** 64px side margins with 24px gutters. Use wide gutters to ensure that glassmorphic containers do not feel claustrophobic.
- **Tablet (8 columns):** 40px side margins with 20px gutters.
- **Mobile (4 columns):** 24px side margins with 16px gutters.

Spacing follows a strict 8px linear scale. Large components should be padded with `32px` or `48px` to maintain the \"Generous Spacing\" requirement of the brand narrative.

## Elevation & Depth

Depth is achieved through **Optical Layering** rather than traditional drop shadows. The system uses three primary methods to define hierarchy:

1.  **Glassmorphism (Backdrop Blur):** Primary containers utilize a 16px to 24px backdrop blur with a 3% white fill. This creates a \"frosted lens\" effect that allows the background colors to bleed through softly.
2.  **Subtle Outlines:** Every elevated surface must have a 1px solid border. Use a top-down gradient on borders (white at 15% opacity at the top, fading to 5% at the bottom) to simulate physical light hitting an edge.
3.  **Luminescent Glows:** Active elements (like focused inputs or primary buttons) should emit a soft Neon Purple glow (`0px 0px 20px rgba(188, 19, 254, 0.3)`).

## Shapes

The design system employs **Rounded (Level 2)** geometry. While the brand is high-tech, slightly softened corners (8px base) prevent the UI from feeling hostile or overly \"brutalist.\"

- **Base Radius:** 8px (`0.5rem`) for standard buttons and input fields.
- **Large Radius:** 16px (`1rem`) for primary cards and modal containers.
- **Outer Radius:** 24px (`1.5rem`) for the main content wrappers or hero sections.

Interaction targets (checkboxes/radio toggles) follow a more rigid 4px radius to maintain a technical feel.

## Components

### Buttons
- **Primary:** Solid Neon Purple background, white text, with a 15% glow on hover.
- **Secondary (Glass):** Transparent background with 16px backdrop blur, 1px white border (20% opacity), and Soft Violet text.
- **Ghost:** No background or border; Soft Violet text that turns white on hover.

### Input Fields
Inputs should resemble cockpit instruments. Use a dark, semi-transparent background (10% white) with a 1px border. On focus, the border transitions to Neon Purple with a subtle outer glow. Labels should be in JetBrains Mono, positioned above the field in All-Caps.

### Cards & Containers
Cards are the primary expression of the Glassmorphism style. They must include:
- `backdrop-filter: blur(20px)`
- `background: rgba(255, 255, 255, 0.03)`
- `border: 1px solid rgba(255, 255, 255, 0.1)`

### Chips & Badges
Small, capsule-shaped elements with high-contrast borders. Status badges use \"Glow\" states: a green glow for \"Orbital,\" a red pulse for \"Critical,\" and a purple glow for \"Active.\"

### Data Visualizations
Charts should use thin, 1.5px strokes. Avoid solid fills; use gradients that bleed from the accent color into transparency to maintain the \"light-based\" aesthetic.
