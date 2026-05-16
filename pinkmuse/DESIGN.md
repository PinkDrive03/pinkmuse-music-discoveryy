---
name: PinkMuse
colors:
  surface: '#161313'
  surface-dim: '#161313'
  surface-bright: '#3c3839'
  surface-container-lowest: '#100d0e'
  surface-container-low: '#1e1b1b'
  surface-container: '#221f1f'
  surface-container-high: '#2d292a'
  surface-container-highest: '#383434'
  on-surface: '#e9e0e1'
  on-surface-variant: '#d3c3c5'
  inverse-surface: '#e9e0e1'
  inverse-on-surface: '#332f30'
  outline: '#9b8d90'
  outline-variant: '#4f4446'
  surface-tint: '#e7bbc6'
  primary: '#fff8f8'
  on-primary: '#452830'
  primary-container: '#ffd1dc'
  on-primary-container: '#7a5761'
  inverse-primary: '#78555e'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#fff7ff'
  on-tertiary: '#411478'
  tertiary-container: '#e9d5ff'
  on-tertiary-container: '#744cac'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd9e2'
  primary-fixed-dim: '#e7bbc6'
  on-primary-fixed: '#2d141c'
  on-primary-fixed-variant: '#5e3e47'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#eddcff'
  tertiary-fixed-dim: '#d7baff'
  on-tertiary-fixed: '#290055'
  on-tertiary-fixed-variant: '#593090'
  background: '#161313'
  on-background: '#e9e0e1'
  surface-variant: '#383434'
typography:
  headline-xl:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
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
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style
The design system embodies a "Modern Dreamy" aesthetic, blending the soft, ethereal qualities of feminine pastel aesthetics with the sharp, high-fidelity atmosphere of a premium music platform. It is designed to evoke a sense of late-night inspiration, intimacy, and rhythmic flow.

The visual direction leverages a high-contrast interplay between deep midnight voids and luminous pink accents. The style is primarily **Glassmorphic**, utilizing translucent layers and background blurs to simulate depth and a "dream-state" interface. Glowing accents are used sparingly but purposefully to draw attention to active states and musical progression, creating a tactile yet digital-first experience.

## Colors
The palette is rooted in a dark-mode-first approach to prioritize content immersion. 

- **Primary (Pastel Pink):** Used for key actions, brand moments, and primary iconography. It should feel soft, never neon.
- **Secondary (Midnight):** The foundation of the UI. This isn't a pure black, but a deep, desaturated purple-black that provides a softer canvas for pink glows.
- **Tertiary (Dusty Lavender):** Used for secondary interactive elements and to bridge the gap between the pink and the dark background.
- **Surface & Glass:** Backgrounds should use semi-transparent layers of `#1A1A1A` with a 20-40px background blur to maintain the dreamy, layered feel.

## Typography
The typography system balances geometric precision with modern readability. 

**Sora** is used for headlines to provide a futuristic, rhythmic character. Its wide stance and unique apertures give the app a distinct "music-tech" personality. **Hanken Grotesk** serves as the functional workhorse for body text and labels, ensuring high legibility against dark backgrounds. 

For large displays, use tighter letter spacing on headlines to increase the "edgy" feel. For all body text, ensure a generous line-height to maintain the airy, "dreamy" quality of the brand.

## Layout & Spacing
The layout follows a fluid-grid philosophy with generous margins to prevent the UI from feeling cluttered. 

- **Desktop:** 12-column grid with 64px outer margins. Use large "hero" areas for featured artists or playlists.
- **Mobile:** 4-column grid with 20px outer margins. 
- **Rhythm:** Use an 8px base unit. Component internal padding should lean towards "spacious" (e.g., 24px padding for cards) to support the relaxed, dreamy vibe. 

Elements should often overlap slightly—such as album art floating over a blurred glass container—to reinforce the sense of depth.

## Elevation & Depth
In this design system, depth is communicated through **Glassmorphism** and **Ambient Glows** rather than traditional shadows.

1.  **Base Layer:** The midnight background.
2.  **Middle Layer (Glass):** Semi-transparent containers (15-25% opacity) with a 24px background blur. These should have a subtle 1px inner border (top-down) in a light pink tint to simulate a light catch.
3.  **Floating Layer (Glow):** Interactive elements or featured content should emit a soft, diffused drop shadow using the Primary Pink color (e.g., `drop-shadow(0 10px 20px rgba(255, 209, 220, 0.3))`).

Avoid harsh black shadows; instead, use darker, more saturated purple tints for occlusion.

## Shapes
The shape language is consistently soft and organic. 

Standard components (buttons, input fields) use a 0.5rem (8px) radius. Larger containers like music cards or modal sheets use "rounded-lg" (16px) or "rounded-xl" (24px) to emphasize the approachable, feminine side of the brand. Search bars and pill-tags should be fully rounded (pill-shaped) to provide a visual break from the more structured grid elements.

## Components
- **Buttons:** Primary buttons are solid Pastel Pink with dark text. Secondary buttons should be glass-styled with a thin pink border. Always apply a soft pink outer glow on hover.
- **Cards:** Use glassmorphism for playlist and album cards. The album art should have a slightly larger corner radius than the container it sits in.
- **Input Fields:** Dark, recessed backgrounds with a thin pink bottom-border that "activates" into a full border with a glow when focused.
- **Chips/Badges:** Pill-shaped, semi-transparent purple with primary pink text. Used for genres or mood tags.
- **Music Player Bar:** A persistent blurred glass footer. The progress bar should be a glowing pink line, with the "thumb" being a slightly larger glowing circle.
- **Lists:** Clean, high-contrast rows with subtle separators. Use generous vertical padding (16px+) to maintain the airy feel.