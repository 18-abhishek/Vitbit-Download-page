---
name: Academic Companion Modernist
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#42474f'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#727780'
  outline-variant: '#c2c7d1'
  surface-tint: '#2d6197'
  primary: '#00355f'
  on-primary: '#ffffff'
  primary-container: '#0f4c81'
  on-primary-container: '#8ebdf9'
  inverse-primary: '#a0c9ff'
  secondary: '#006398'
  on-secondary: '#ffffff'
  secondary-container: '#5bb8fe'
  on-secondary-container: '#00476e'
  tertiary: '#003942'
  on-tertiary: '#ffffff'
  tertiary-container: '#00525e'
  on-tertiary-container: '#06cce7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#a0c9ff'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#07497d'
  secondary-fixed: '#cce5ff'
  secondary-fixed-dim: '#93ccff'
  on-secondary-fixed: '#001d31'
  on-secondary-fixed-variant: '#004b73'
  tertiary-fixed: '#a2eeff'
  tertiary-fixed-dim: '#2fd9f4'
  on-tertiary-fixed: '#001f25'
  on-tertiary-fixed-variant: '#004e5a'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  title-metric:
    fontFamily: Plus Jakarta Sans
    fontSize: 44px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.03em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-badge:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.25rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style

This design system crafts an airy, focused, and energizing student portal and companion ecosystem. The interface bridges academic rigor with daily student life through a fresh, serene visual language anchored in airy sky blues, grounded deep ocean slate, and crisp white modular cards.

The primary persona is the ambitious, tech-savvy university student juggling lecture schedules, attendance thresholds, grade metrics, and deadlines. The UI evokes clarity, calm confidence, and seamless momentum—eliminating academic anxiety through high legibility, soft pill radii, tactile progress representations, and punchy status micro-accents.

Drawing heavily from modern soft-minimalism and contemporary mobile app card architecture, this aesthetic emphasizes:
- Gentle background atmospheric orbs and layered tints (`#EBF5FB` to `#E2F0F9`).
- Deep ocean slate navigation anchors and high-contrast typographic hierarchy.
- Vibrant, unmistakable status indicators (warning pinks, success emeralds, alert ambers) that transform data-dense tables into glanceable insights.

## Colors

The palette balances academic authority with youthful, clear productivity.

### Application Roles
- **Primary (`#0F4C81`)**: The anchor tone for primary actions, prominent titles, structural framing, and active tab icons.
- **Secondary (`#0284C7`)**: Interactive links, progress fill bars, accent highlights, and informational iconography.
- **Tertiary (`#22D3EE`)**: Bright cyan highlights, energetic pill badges, and active state blurs.
- **Neutral Deep (`#0F172A`, `#1E293B`)**: Maximum-contrast text for critical headings, numbers, and primary labels.
- **Neutral Muted (`#64748B`)**: Secondary course codes, date meta-tags, and subtle descriptors.
- **Canvas / Background (`#EBF5FB`)**: A soft sky-blue canvas with subtle tinted radial wash orbs (`#D7EBF7`).
- **Surface Crisp (`#FFFFFF`)**: Pure white card surfaces creating clean figure-ground separation against the sky canvas.
- **Border Subtle (`#D0E3F0`)**: Low-opacity hairline strokes defining card perimeters and nested sections.

### Status Accent Matrix
- **Alert / Danger (`#F43F5E`)**: Critical attendance shortfalls, urgent exam warnings, and imminent deadlines.
- **Success (`#10B981`)**: Exemplary attendance metrics, top tier grades (A+, A), and completed tasks.
- **Warning / Notice (`#F59E0B`)**: Impending deadlines, middle-grade bands, and schedule shifts.
- **Info Tint (`#E0F2FE`)**: Subtle badge backdrops pairing with `#0284C7`.

## Typography

Plus Jakarta Sans is utilized across all hierarchies to reinforce geometric precision, welcoming roundness, and exceptional legibility at small sizes.

- **Headlines & Metric Displays**: Set with tight negative tracking (`-0.02em` to `-0.03em`) and substantial weight (`700` to `800`) to provide instant anchor points for key figures like GPA scores, attendance percentages, and course modules.
- **Body Copy**: Standard neutral tracking with comfortable line heights to facilitate prolonged reading of timetables, policies, and academic updates.
- **Labels & Micro-Badges**: Set in semi-bold and bold weights with subtle positive letter spacing to maintain clarity on pill-shaped status tags and timeline dates.

## Layout & Spacing

The layout philosophy follows a structured fluid grid optimized for responsive modularity across desktop landing sections and mobile portal containers.

### Grid & Canvas Structure
- **Desktop & Landing Views**: 12-column grid maxing out at `1280px` container width, with `1.5rem` to `2rem` gutters and dynamic section margins (`4rem` to `6rem`).
- **Mobile Container (In-App Previews)**: 4-column fluid layout with an edge margin of `1.25rem` and internal component padding of `1rem` to `1.25rem`.
- **Vertical Rhythm**: A strict 4px / 8px baseline cadence governs row gap spacing, ensuring lists, progress cards, and data badges maintain consistent vertical equilibrium.

## Elevation & Depth

This design system avoids dark or heavy drop shadows, relying instead on clean surface contrast, crisp ghost outlines, and soft atmospheric ambient glows.

- **Level 0 (Canvas Base)**: `#EBF5FB` tinted foundation, occasionally overlaid with subtle radial color washes in `#D5E8F7` at 40% opacity.
- **Level 1 (Card & Modular Tier)**: `#FFFFFF` surface accompanied by a subtle border (`1px solid #D0E3F0`) and an ambient, low-opacity shadow (`box-shadow: 0 8px 24px -4px rgba(15, 76, 129, 0.06)`).
- **Level 2 (Floating Action & Nav Elements)**: Docked bottom navigation bars and floating chips use pure white with higher diffusion (`0 12px 32px -6px rgba(15, 76, 129, 0.12)`) and a `1px` border in `#E2EEF8`.
- **Level 3 (Modal / Overlays)**: Surface white or frosted deep navy (`rgba(15, 76, 129, 0.95)`) with backdrop blur (`12px`) and gentle top lighting highlights.

## Shapes

The interface embraces an ultra-soft, friendly pill-oriented design language (Radius Level 3):
- **Base Cards & Modules**: `24px` (`rounded-3xl` / `1.5rem`) for primary academic modules, schedule segments, and metric panels.
- **Pills, Badges & Interactive Buttons**: `9999px` full-pill radius for status tags, metric caps, and primary CTA controls.
- **Nested Progress Tracks**: `9999px` full-pill rounding on track backgrounds and filling bars to maintain soft physical feedback.

## Components

### Buttons & Interactive Controls
- **Primary CTA**: Background `#0F4C81`, text `#FFFFFF`, full-pill radius (`rounded-full`), padded with `12px 24px`. On hover, subtle elevation shift with background transitioning to `#0B3954`.
- **Secondary / Action Pills**: White surface with `#0F4C81` outline (`1.5px`), bold typography, and micro icons (e.g., refresh or forward chevron).
- **Icon Action Buttons**: Circular pill containers (`44px x 44px`) in `#0F4C81` with crisp white iconography for back arrows, bookmarks, and quick filters.

### Cards & Metrics
- **Metric Highlights**: Pure white cards with `24px` radius, subtle border (`#D0E3F0`), displaying large title metrics (e.g., `9.23 / 10`) where the denominator is highlighted in punchy pink (`#F43F5E`) or cyan (`#0284C7`).
- **Timeline & Schedule Rows**: White card modules containing date-indicator left blocks, vertical connector lines, course descriptions in deep slate (`#0F172A`), and trailing disclosure carats (`#64748B`).

### Status Badges & Chips
- **Urgent / Warning Badge**: Pale pink background (`#FFE4E6`), text `#F43F5E`, pill-shaped with `4px 10px` padding and `11px` uppercase tracking.
- **Success Badge**: Soft mint background (`#D1FAE5`), text `#047857`, communicating cleared attendance or top grades.
- **Calendar Date Pill**: Deep navy circle background (`#0F4C81`) with white text and a dot indicator below to signify active selection.

### Progress Bars
- **Attendance & Goal Trackers**: Dual-tier pill tracks with an unfilled container in `#E2EDF5` and a solid fill in `#0F4C81` or gradient teal `#0284C7`. Heights fixed at `8px` or `12px` with full rounded ends.

### Navigation Dock
- **Floating Bottom Bar**: Padded pill bar floating `16px` above screen bounds in `#FFFFFF` with `24px` rounding, hosting 4 primary tab slots (Home, Calendar, Settings, Profile) rendered in `#0F4C81` with clean semantic iconography.