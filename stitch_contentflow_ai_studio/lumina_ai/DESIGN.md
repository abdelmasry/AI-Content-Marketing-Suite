---
name: Lumina AI
colors:
  surface: '#f9f9ff'
  surface-dim: '#d0daf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e8eeff'
  surface-container-high: '#dfe8ff'
  surface-container-highest: '#d9e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#45474c'
  inverse-surface: '#273143'
  inverse-on-surface: '#ecf0ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e71'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#141b2c'
  on-primary-container: '#7c8498'
  inverse-primary: '#bfc6dc'
  secondary: '#4b41e1'
  on-secondary: '#ffffff'
  secondary-container: '#645efb'
  on-secondary-container: '#fffbff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#25005a'
  on-tertiary-container: '#9863ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe2f9'
  primary-fixed-dim: '#bfc6dc'
  on-primary-fixed: '#141b2c'
  on-primary-fixed-variant: '#3f4759'
  secondary-fixed: '#e2dfff'
  secondary-fixed-dim: '#c3c0ff'
  on-secondary-fixed: '#0f0069'
  on-secondary-fixed-variant: '#3323cc'
  tertiary-fixed: '#eaddff'
  tertiary-fixed-dim: '#d2bbff'
  on-tertiary-fixed: '#25005a'
  on-tertiary-fixed-variant: '#5a00c6'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d9e3fb'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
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
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
This design system is built for a professional SaaS environment focused on AI-driven content marketing. The brand personality is **authoritative, innovative, and highly dependable**. It aims to evoke an emotional response of "intelligent calm"—reducing the noise of content creation through structured clarity.

The aesthetic follows a **Corporate Modern** foundation infused with **Subtle Glassmorphism**. This "AI-native" look is achieved through the use of translucent layers for utility panels, precise 1px borders to define hierarchy, and a restrained use of whitespace to ensure the data-heavy nature of marketing suites remains digestible. The style prioritizes functional elegance over decorative flair.

## Colors
The palette is rooted in a professional **Deep Navy** (#101828) for core branding and primary text, ensuring a sense of stability and institutional trust. **Vibrant Indigo** (#4F46E5) serves as the primary action color, used for CTA buttons, active states, and focus indicators.

A **Tertiary Violet** (#7C3AED) is reserved specifically for "AI-enhanced" features, creating a visual distinction between standard CRUD operations and generative AI actions. The **Neutral** scale utilizes cool grays to maintain a crisp, clean environment that prevents visual fatigue during long editing sessions.

## Typography
The system uses **Inter** exclusively to leverage its exceptional readability and systematic feel. Headlines use a tighter letter-spacing and heavier weights to anchor pages. Body text is optimized for long-form reading with a generous 1.5x line height. 

Label styles are designed for UI metadata; they utilize medium weights and subtle tracking to remain legible at small sizes within dense dashboards. "AI-generated" content previews should utilize `body-lg` to differentiate output from the surrounding interface.

## Layout & Spacing
The layout follows a **12-column Fluid Grid** for desktop applications, transitioning to a **4-column grid** on mobile. The system relies on an **8px base unit** to ensure mathematical consistency across all components.

- **Desktop (1440px+):** Max-width containers of 1280px, 32px side margins.
- **Tablet (768px - 1439px):** Fluid width, 24px margins, 16px gutters.
- **Mobile (<767px):** Single column, 16px margins.

Vertical rhythm is maintained by using the `md` (24px) spacing unit for most component gaps, while `xl` (48px) is used to separate distinct logical sections of a page.

## Elevation & Depth
Depth is created through **Tonal Layering** and **Ambient Shadows**. This design system avoids heavy shadows, instead using a multi-layered approach:

1.  **Level 0 (Base):** Solid neutral-50 background.
2.  **Level 1 (Cards/Containers):** White background, 1px neutral-200 border, and a very soft 4% opacity shadow (0px 2px 4px).
3.  **Level 2 (Overlays/Dropdowns):** Glassmorphic blur (20px) with 90% white opacity and a 10% opacity shadow (0px 10px 15px).
4.  **AI Focus:** A subtle "glow" using a 2px outer stroke in the primary indigo at 10% opacity to highlight active AI processes.

Borders are the primary method of separation, kept at 1px width with low-contrast gray tones.

## Shapes
The system uses a **Soft (Level 1)** rounding logic. This balances the professional "structured" feel of a financial or SaaS tool with the approachability of a modern creative suite. 

- **Standard Components:** Buttons, Inputs, and Small Cards use `rounded` (4px / 0.25rem).
- **Main Containers:** Large dashboard panels and modal windows use `rounded-lg` (8px / 0.5rem).
- **Interactive Tags:** Status chips and badges may use `rounded-xl` (12px / 0.75rem) to differentiate them from actionable buttons.

## Components

### Buttons
- **Primary:** Deep Navy background, white text. No shadow, 1px inset border for crispness.
- **Secondary:** White background, 1px gray border, Navy text.
- **AI Action:** Gradient background (Indigo to Violet), white text.

### Input Fields
Inputs should be clean with a 1px border. On focus, the border transitions to Indigo with a 2px soft outer glow. Labels are always positioned above the input field using `label-md`.

### Cards
Cards are the primary container for content blocks. They utilize a white background, 1px border (#EAECF0), and 16px-24px internal padding. For AI-generated previews, the card may have a very subtle indigo-tinted background (#F9FAFB).

### Chips & Badges
Small, low-profile shapes with `label-sm` text. Use semantic colors: Green for "Published," Blue for "Draft," and a Violet gradient for "AI Processing."

### AI Context Toolbar
A floating, semi-transparent (glassmorphic) toolbar that appears over selected text or media. It features a backdrop-blur (12px) and a primary indigo border to signal AI intervention capabilities.