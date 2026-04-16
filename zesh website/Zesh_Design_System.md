# Zesh Design System

## Overview
This document captures the translated design system for Zesh Agency based on:

- The provided editorial-tech / glassmorphism / brutalist direction
- The implemented website in this workspace
- Live brand grounding from [zeshagency.com](https://zeshagency.com/)
- Extracted dominant logo colors from the live Zesh logo asset

The system is designed for a modern creative, media, and technology agency serving founders, startups, growth-stage companies, and global clients looking for execution partners.

## Brand Positioning
Zesh should feel:

- Analytical but creative
- Performance-driven
- Global yet lean
- Premium, modern, and execution-first
- More like digital operators than a traditional agency

Core brand principle:

`Execution > Decoration`

## Design Philosophy
Primary visual direction:

- Editorial brutalism with glass restraint
- Dark premium shell with amber-led signal accents
- Asymmetric storytelling layout with strong typographic anchors
- Medium-high information density balanced with intentional whitespace

The system should feel:

- Sharp
- Confident
- Slightly aggressive
- Premium-tech
- Cinematic but controlled

## Brand Colors
These colors are grounded in the live Zesh site and logo asset.

### Primary Brand Anchors
- `#FCAF3B` — primary brand accent
- `#2D2D2D` — primary dark companion
- `#FFFFFF` — primary light contrast

### Derived System Neutrals
- `#242424` — `bg.primary`
- `#2D2D2D` — `bg.surface`
- `#383838` — `bg.elevated`
- `#D1D5DB` — `text.secondary`
- `#9CA3AF` — `text.muted`

### Accent Extension
- `#FCAF3B` — `accent.primary`
- `#FFD27A` — `accent.secondary`

### Functional Tokens
```css
--bg-primary: #242424;
--bg-surface: #2D2D2D;
--bg-tint: #383838;
--text-primary: #FFFFFF;
--text-secondary: #D1D5DB;
--text-muted: #9CA3AF;
--accent-primary: #FCAF3B;
--accent-secondary: #FFD27A;
--border-subtle: rgba(255,255,255,0.08);
--glass-bg: rgba(255,255,255,0.04);
--glass-border: rgba(255,255,255,0.08);
--glass-blur: 16px;
```

### Gradient System
Use only a small number of gradients.

- Brand accent gradient:
  `linear-gradient(135deg, #FCAF3B, #FFD27A)`
- Dark surface gradient:
  `linear-gradient(180deg, #242424, #2D2D2D)`
- Ambient glow:
  radial amber glows using low-opacity `#FCAF3B` and `#FFD27A`

## Typography
### Type Strategy
- Display type should feel bold, editorial, and high authority
- Body copy should stay neutral, readable, and operational
- Headings should carry most of the hierarchy, not color

### Current Implementation
- Sans: `Inter`
- Display: `Inter`

Recommended future display upgrade if desired:

- `Anton`
- `Bebas Neue`
- `Druk` style condensed display

### Scale
- Hero: `64px - 88px`
- Section heading: `42px - 48px`
- Card heading: `24px - 32px`
- Body: `16px - 18px`
- Caption / eyebrow: `12px - 13px`

### Usage Rules
- Use uppercase for eyebrows, labels, and utility metadata
- Keep tracking wide for captions and section markers
- Keep heading line-height tight
- Use sentence case or title case for body-facing copy

## Layout System
### Grid
- 12-column responsive grid
- 24px gutter
- 1200px max container in the current implementation

### Layout Patterns
- Split hero: large message left, floating visual system card right
- Modular documentation sections
- Editorial block stacking
- Glass-grouped content modules
- Logo / capability lattice grids

### Breakpoint Intent
- Mobile: stacked cards, preserved contrast, simplified asymmetry
- Tablet: wider cards, partial split sections
- Desktop: full editorial split layouts and floating visual anchors

## Surface System
### Shell
The dominant shell should remain matte charcoal, not glossy.

### Glass
Glass is secondary and should only be used for:

- Grouping related content
- Visual telemetry / metric panels
- System cards
- Highlighted narrative modules

Glass token set:

- Background: `rgba(255,255,255,0.04)`
- Border: `rgba(255,255,255,0.08)`
- Blur: `16px`

### Border + Shadow
- Border: subtle white alpha only
- Strong shadow for grouped modules
- Avoid bright outer glow except around focal hero elements

## Component System
### Buttons
Primary button:

- Fill: amber gradient
- Text: dark charcoal
- Radius: full pill
- Tone: bold, premium, conversion-led

Secondary button:

- Transparent surface
- White text
- Subtle border
- Used only where the primary button already exists nearby

### Pills
- Rounded full-pill shape
- Transparent or low-opacity dark fill
- Utility labeling only
- Accent should be minimal

### Cards
Three main card behaviors:

- Matte content card
- Glass system card
- Highlight visual slab

Cards should preserve:

- Large radius
- Low visual noise
- Strong hierarchy through typography

### Navigation
- Sticky nav
- Dark translucent shell
- Minimal link treatment
- CTA lives on the right

## Motion System
Motion should feel premium and restrained.

### Durations
- Fast: `150ms`
- Standard: `300ms`
- Slow ambient: `600ms`

### Motion Patterns
- Hover lift for buttons and cards
- Soft reveal on section entry
- Ambient glow drift in hero and visual surfaces

### Easing
```css
cubic-bezier(0.4, 0, 0.2, 1)
```

## Visual Effects
- Low-opacity grid overlays
- Soft ambient amber glow
- Matte-charcoal backgrounds
- Limited glass blur
- Strong but controlled contrast

Avoid:

- Rainbow gradients
- Neon multi-accent systems
- Decorative blur on every surface
- Over-animated dashboards

## Usage Guidelines
- Use hierarchy before color
- Use amber only for emphasis, not as a background default
- Keep neutrals within the charcoal family
- Reserve glass for grouped information and premium highlights
- Maintain high contrast on every breakpoint
- The interface must feel intentional, not ornamental

## Implementation Mapping
The current website implementation reflects this system in:

- [App.tsx](C:/Users/sagar/Downloads/GK/src/App.tsx)
- [index.css](C:/Users/sagar/Downloads/GK/src/index.css)

### Token Mapping
```css
bg.primary      -> #242424
bg.surface      -> #2D2D2D
bg.elevated     -> #383838
text.primary    -> #FFFFFF
text.secondary  -> #D1D5DB
text.muted      -> #9CA3AF
accent.primary  -> #FCAF3B
accent.secondary-> #FFD27A
```

### Current Website Sections
- Hero manifesto
- Brand capability lattice
- Design philosophy
- Layout modules
- Tokens
- Motion and effects

## Source Notes
This system was grounded using:

- [zeshagency.com](https://zeshagency.com/)
- Live homepage metadata
- Live logo asset referenced by the site metadata

Extracted dominant logo colors:

- `#FCAF3B`
- `#2D2D2D`

Because the site CSS was not fully retrievable, derived neutrals were created from the extracted dark companion color rather than invented from unrelated hues.
