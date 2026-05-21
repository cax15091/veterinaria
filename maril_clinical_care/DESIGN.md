---
name: Marilú Clinical Care
colors:
  surface: '#f8f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#414752'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#717783'
  outline-variant: '#c1c6d4'
  surface-tint: '#005faf'
  primary: '#005dac'
  on-primary: '#ffffff'
  primary-container: '#1976d2'
  on-primary-container: '#fffdff'
  inverse-primary: '#a5c8ff'
  secondary: '#1b6d24'
  on-secondary: '#ffffff'
  secondary-container: '#a0f399'
  on-secondary-container: '#217128'
  tertiary: '#8d4c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#b16100'
  on-tertiary-container: '#fffeff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#a5c8ff'
  on-primary-fixed: '#001c3a'
  on-primary-fixed-variant: '#004786'
  secondary-fixed: '#a3f69c'
  secondary-fixed-dim: '#88d982'
  on-secondary-fixed: '#002204'
  on-secondary-fixed-variant: '#005312'
  tertiary-fixed: '#ffdcc2'
  tertiary-fixed-dim: '#ffb77b'
  on-tertiary-fixed: '#2e1500'
  on-tertiary-fixed-variant: '#6d3a00'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Open Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Open Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Open Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: Open Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  xxl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is built upon the dual pillar of "Confianza y Cariño" (Trust and Affection). It balances the sterile precision of a high-end medical clinic with the warmth and vibrancy of Mexican hospitality. The aesthetic follows a **Modern-Corporate** direction with a **Soft Humanist** lean, ensuring that pet owners feel both the professional competence of the staff and the genuine emotional connection to their animals.

The UI utilizes generous whitespace to evoke a sense of cleanliness and calm, essential for a veterinary environment. Visual elements should feel approachable, avoiding harsh edges or aggressive contrasts, instead opting for a welcoming, organized, and reliable atmosphere.

## Colors

The palette is rooted in traditional healthcare colors but softened for accessibility.
- **Primary (Veterinary Blue):** Used for primary actions, navigation, and core branding. It symbolizes stability and medical authority.
- **Secondary (Health Green):** Reserved for wellness-related sections, success states, and spa-specific services, representing growth and vitality.
- **Tertiary (Warm Sand/Orange):** An accent used sparingly to highlight "emotional" touchpoints—special offers, spa highlights, or pet birthdays—to provide warmth against the cooler medical tones.
- **Neutrals:** A "Cool Gray" base (#F5F7F9) is used for section backgrounds to keep the interface feeling airy and hygienic without the starkness of pure white.

## Typography

This design system uses **Montserrat** for all display and heading roles. Its geometric yet friendly construction provides a modern, confident tone. For body copy and interface labels, **Open Sans** is employed for its exceptional legibility and neutral, approachable character.

- **Headings:** Should be set in Semi-Bold or Bold to establish a clear hierarchy.
- **Body:** Use Regular weight for general content to maintain a light, airy feel.
- **Labels:** Use Semi-Bold with a slight tracking increase (letter-spacing) for better scanability in forms and buttons.
- **Mobile Scaling:** Headlines scale down by approximately 15% on mobile devices to prevent excessive line wrapping while maintaining impact.

## Layout & Spacing

The system follows a **12-column fixed-grid** model for desktop, transitioning to a fluid single-column layout for mobile. 

- **The 8px Rule:** All margins and paddings are increments of 8px to ensure mathematical harmony.
- **Generous Gutters:** A 24px gutter is used between columns to prevent the "clinical" data from feeling cramped.
- **Section Breathing:** Vertical spacing between major sections (XXL) is intentionally large to reinforce the feeling of an organized, stress-free environment for the pet owner.
- **Safe Areas:** On mobile, a minimum 16px horizontal margin is required for all content.

## Elevation & Depth

To maintain a clean and professional look, this design system avoids heavy shadows. Instead, it utilizes **Ambient Shadows** and **Tonal Layering**:

- **Low-Elevation Surfaces:** Cards and containers use a very soft, diffused shadow (Blur: 12px, Y: 4px, Opacity: 4%) with a slight blue tint (#1976D2 at 5% alpha) to keep them feeling integrated with the brand.
- **Interactive States:** On hover, elevation should increase slightly (Blur: 20px, Y: 8px, Opacity: 8%) to provide tactile feedback.
- **Tonal Depth:** Use secondary background colors (like `surface_blue_light`) to differentiate sections without needing physical borders or heavy shadows.

## Shapes

The shape language is defined by **Medium Roundedness**. 
- **Base Components:** Buttons, input fields, and small tags use a 0.5rem (8px) radius.
- **Large Components:** Cards, hero sections, and image containers use 1rem (16px) or 1.5rem (24px) for a softer, more "cuddly" and pet-friendly aesthetic.
- **Icons:** Should be enclosed in circular or highly rounded containers to maintain the approachable visual theme.

## Components

### Buttons
- **Primary:** High-contrast Blue (#1976D2) with white text. Pill-shaped or heavily rounded (1rem). 
- **Secondary:** Green (#2E7D32) or Blue outlines for less critical actions like "View Details."
- **CTA:** Use the Tertiary Orange (#FB8C00) for "Book Appointment" to ensure high visibility.

### Cards
- White background with the standard soft shadow. 
- Use a 1px border of a slightly darker neutral (#E0E0E0) for definition on pure white backgrounds.
- Padding should be generous (24px - 32px).

### Input Fields
- Soft gray backgrounds (#F5F7F9) with a 2px bottom border that turns Primary Blue on focus.
- Labels are always visible above the field in `label-md` style.

### Specialized Components
- **Service Chips:** Small, rounded badges used to categorize "Spa," "Surgery," or "Consultation," using the light surface colors (`surface_green_light`, etc.) and dark text.
- **Pet Profiles:** Circular image masks for pet avatars to reinforce the friendly, organic nature of the brand.