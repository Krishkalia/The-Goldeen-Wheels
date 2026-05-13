---
name: The Golden Wheels Design System
colors:
  surface: '#fff8f7'
  surface-dim: '#f1d3d0'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ef'
  surface-container: '#ffe9e7'
  surface-container-high: '#ffe2de'
  surface-container-highest: '#f9dcd9'
  on-surface: '#271816'
  on-surface-variant: '#5b403d'
  inverse-surface: '#3e2c2a'
  inverse-on-surface: '#ffedeb'
  outline: '#8f6f6c'
  outline-variant: '#e4beba'
  surface-tint: '#ba1a20'
  primary: '#af101a'
  on-primary: '#ffffff'
  primary-container: '#d32f2f'
  on-primary-container: '#fff2f0'
  inverse-primary: '#ffb3ac'
  secondary: '#4e6073'
  on-secondary: '#ffffff'
  secondary-container: '#cfe2f9'
  on-secondary-container: '#526478'
  tertiary: '#005f7b'
  on-tertiary: '#ffffff'
  tertiary-container: '#00799c'
  on-tertiary-container: '#e9f7ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb3ac'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#930010'
  secondary-fixed: '#d1e4fb'
  secondary-fixed-dim: '#b5c8df'
  on-secondary-fixed: '#091d2e'
  on-secondary-fixed-variant: '#36485b'
  tertiary-fixed: '#bee9ff'
  tertiary-fixed-dim: '#7bd1f8'
  on-tertiary-fixed: '#001f2a'
  on-tertiary-fixed-variant: '#004d65'
  background: '#fff8f7'
  on-background: '#271816'
  surface-variant: '#f9dcd9'
typography:
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.25'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-xl-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.25'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-padding: 80px
---

## Brand & Style

The design system is engineered to project the rugged reliability and industrial precision of Escorts Kubota machinery. It targets farmers, estate managers, and agricultural procurement officers who value durability, uptime, and professional service. 

The aesthetic is **Corporate / Modern** with an **Industrial** edge. It utilizes high-contrast layouts, bold typography, and a deliberate use of structural elements to evoke a sense of strength. The visual narrative focuses on "Mechanical Integrity," combining clean white spaces with high-quality photography of heavy machinery in action. The interface should feel like a premium showroom: organized, efficient, and deeply trustworthy.

## Colors

The color palette is rooted in industrial heritage. 

- **Primary Red (#D32F2F):** Used for branding elements, top banners, and critical indicators. It signifies power and the "Escorts Kubota" identity.
- **Secondary Slate Gray (#2C3E50):** The foundation for text and professional footers. It provides a stable, serious contrast to the vibrant red.
- **Accent Teal (#00BCD4):** Reserved exclusively for high-intent interactions. This high-contrast color breaks the industrial warmth to signal clickability and progress.
- **Surface Tones:** Use pure white for primary content areas to maintain a modern e-commerce feel, and Light Gray for section backgrounds to separate different types of machinery or spare parts.

## Typography

This design system uses a combination of **Montserrat** for headlines to convey authority and urban modernism, and **Inter** for body text to ensure maximum legibility for technical specifications and part numbers.

- **Headlines:** Always bold or semi-bold. Use "Headline XL" for hero sections featuring flagship tractors.
- **Body Text:** Use Inter at 16px for general descriptions. For dense technical specifications and tables, drop to 14px (Body MD) to maintain clarity without overwhelming the user.
- **Letter Spacing:** Headlines utilize a slight negative tracking (-0.02em) to appear more compact and "sturdy."

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain a structured, showroom-like appearance. 

- **Desktop (1280px+):** 12-column grid with 24px gutters. Sections are separated by generous 80px vertical padding to allow the machinery imagery to breathe.
- **Tablet (768px - 1024px):** 8-column grid with 20px gutters.
- **Mobile (< 767px):** 4-column fluid grid with 16px side margins. 

Spacing units follow a 4px/8px base system to ensure mathematical alignment throughout the industrial layout.

## Elevation & Depth

To maintain the rugged and industrial feel, this design system avoids overly soft or dreamy depth. Instead, it uses **low-contrast shadows** and **tonal layering**:

- **Level 0 (Flat):** Primary background (#FFFFFF).
- **Level 1 (Subtle):** Cards and container elements. Use a very soft shadow: `0px 2px 8px rgba(44, 62, 80, 0.08)`.
- **Level 2 (Interactive):** Hover states for product cards. The shadow intensifies slightly while the element scales by 1.05x to create a "lifting" effect.
- **Structural Depth:** Use thin 1px borders (#E0E0E0) for input fields and part lists to maintain a clean, technical grid.

## Shapes

The shape language is **Soft (0.25rem/4px)** for most functional components. This subtle rounding prevents the UI from feeling sharp or aggressive while maintaining the rigid, structural character of agricultural engineering.

- **Standard (4px):** Buttons, Input Fields, and Checkboxes.
- **Large (8px):** Product Cards and Image Containers.
- **Circular:** Used exclusively for notification badges and icon backgrounds in the navigation bar.

## Components

### Navigation
The header features a dual-layer design:
- **Top Bar:** Solid Red (#D32F2F) for emergency contacts and service locations.
- **Main Nav:** Clean White background. Active links and hover states are indicated by a 3px Teal (#00BCD4) underline, providing a sharp visual break from the primary red.

### Buttons
- **Primary CTA:** Solid Teal (#00BCD4) with white text. Apply a subtle 4px corner radius. On hover, the button should lift slightly (Y: -2px) with a transition of 200ms.
- **Secondary/Secondary Machinery:** Red (#D32F2F) with white text for "View Details" or "Request Quote."
- **Ghost/Outline:** Slate Gray (#2C3E50) border and text for "Compare" or "Specs."

### Product Cards
Cards are the workhorse of the e-commerce experience.
- Use a white background with a 1px Light Gray border.
- Images of machinery should be clipped to the top 2/3 of the card with a light gray background to ensure white tractor frames pop.
- On hover: Scale 1.05x and increase shadow depth.

### Spare Parts Lists
- Use high-density rows with alternating Light Gray (#F5F5F5) backgrounds.
- Each row should clearly display the Part ID in a bold Slate Gray font for easy scanning.

### Input Fields
- Clean, 1px Slate Gray borders. When focused, the border transitions to Red (#D32F2F) with a subtle inner glow.

### Footer
- Background: Slate Gray (#2C3E50).
- Typography: White for headings and Light Gray for links.
- Bottom line should include the "Authorized Dealer" badge for Escorts Kubota to reinforce trust.