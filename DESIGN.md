---
name: Pitch Dynamic
colors:
  surface: '#111415'
  surface-dim: '#111415'
  surface-bright: '#373a3b'
  surface-container-lowest: '#0c0f10'
  surface-container-low: '#191c1d'
  surface-container: '#1d2021'
  surface-container-high: '#282a2b'
  surface-container-highest: '#323536'
  on-surface: '#e1e3e4'
  on-surface-variant: '#bfc9bf'
  inverse-surface: '#e1e3e4'
  inverse-on-surface: '#2e3132'
  outline: '#8a938a'
  outline-variant: '#404942'
  surface-tint: '#92d5a9'
  primary: '#92d5a9'
  on-primary: '#00391f'
  primary-container: '#004d2c'
  on-primary-container: '#7bbd93'
  inverse-primary: '#296a46'
  secondary: '#fff9ef'
  on-secondary: '#3a3000'
  secondary-container: '#ffdb3c'
  on-secondary-container: '#725f00'
  tertiary: '#ffb3b1'
  on-tertiary: '#680011'
  tertiary-container: '#8a001a'
  on-tertiary-container: '#ff8f8d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#aef2c4'
  primary-fixed-dim: '#92d5a9'
  on-primary-fixed: '#002110'
  on-primary-fixed-variant: '#085230'
  secondary-fixed: '#ffe16d'
  secondary-fixed-dim: '#e9c400'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#544600'
  tertiary-fixed: '#ffdad8'
  tertiary-fixed-dim: '#ffb3b1'
  on-tertiary-fixed: '#410007'
  on-tertiary-fixed-variant: '#92001c'
  background: '#111415'
  on-background: '#e1e3e4'
  surface-variant: '#323536'
typography:
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '900'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 34px
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
  stats-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  container-margin: 16px
  gutter: 12px
---

## Brand & Style

The design system is engineered to capture the electric atmosphere of a global football tournament. It targets a diverse, mobile-first audience of passionate fans who require instant access to scores, stats, and stories. The brand personality is **vibrant, energetic, and authoritative**, evoking the feeling of standing in a floodlit stadium at kickoff.

The visual style is a fusion of **Modern Corporate** and **Glassmorphism**. It utilizes clean, structured layouts to manage dense data, layered over a rich, immersive background. The interface employs "Pitch Glass"—semi-transparent surfaces with high-quality backdrop blurs—to maintain a sense of depth and movement. Subtle geometric patterns derived from icosahedron soccer ball panels and rhythmic national motifs are used as low-opacity watermarks to reinforce the athletic theme without distracting from the content.

## Colors

This design system utilizes a high-contrast dark mode as its default state to emulate the "night match" experience. 

- **Primary (Stadium Green):** Used for the core background and deep surfaces. It provides a lush, grounded foundation.
- **Secondary (Trophy Gold):** Reserved for highlights, champion states, and primary calls to action. It signifies prestige and victory.
- **Dynamic Accents:** Vibrant Red and Blue are used for team-specific data visualization, live status indicators (e.g., "Live" badges), and urgent notifications.
- **Neutral:** A crisp off-white used exclusively for high-readability text and primary UI icons against the dark backgrounds.

## Typography

The typography strategy emphasizes **athletic impact** and **data clarity**. 

Headlines use **Montserrat** in heavy weights (ExtraBold/Black) with tight letter spacing to mimic sports broadcasting graphics. For body copy, **Plus Jakarta Sans** provides a friendly yet modern feel that remains legible on small screens. **JetBrains Mono** is introduced as a specialized utility font for scoreboards, match timers, and technical statistics to ensure tabular numbers align perfectly.

On mobile devices, headline sizes scale down to prevent excessive line-breaking, while maintaining their heavy weight to preserve the brand's "loud" personality.

## Layout & Spacing

The system follows a **4px baseline grid** for micro-spacing and a **fluid 12-column grid** for desktop. For the primary mobile experience, the layout relies on a single-column stack with 16px side margins.

- **Mobile:** Content spans the full width minus margins. Cards use 12px gutters.
- **Tablet (768px+):** Transitions to a 2-column masonry layout for news and match cards.
- **Desktop (1200px+):** Fixed maximum width of 1280px. Sidebar navigation is introduced on the left, with statistics/lineups pinned to the right.

Spacing is generous around interactive elements to ensure high "tappability" during fast-paced match events.

## Elevation & Depth

Depth is achieved through **Tonal Layering** combined with **Glassmorphism**. 

1. **Base (Pitch):** The deep primary green.
2. **Surface (Locker):** A slightly lighter green (#005E36) used for card containers.
3. **Glass (Overlay):** Used for navigation bars and modal overlays. These use a 12% white tint with a 16px backdrop blur.
4. **Highlights:** Inner glows (1px stroke, 10% white) are applied to the top edge of cards to simulate stadium lighting hitting the UI. 

Shadows are avoided in favor of subtle border-strokes (1px at 15% opacity) to keep the UI feeling "sharp" and high-performance.

## Shapes

The shape language is **Rounded**, balancing the aggressive typography with a modern, approachable feel. 

- **Standard Cards:** 0.5rem (8px) corner radius.
- **Interactive Buttons:** 1rem (16px) corner radius to differentiate them from static containers.
- **Badges/Chips:** Full pill-shape for team names and status indicators.
- **Geometric Accents:** Hexagonal clipping paths are used for player avatars and "Match of the Day" features, echoing the pattern of a soccer ball.

## Components

- **Buttons:** Primary buttons use the Trophy Gold (#FFD700) with black text for maximum visibility. Secondary buttons are "Ghost" style with a white 1px border.
- **Match Cards:** Features the two national flags, score in the center (Mono font), and a "Live" pulse indicator in Red (#E01E37). 
- **Glass Chips:** Small, semi-transparent labels used for match minutes or categories, utilizing a heavy backdrop blur.
- **Lists:** Clean rows with 1px bottom dividers in 10% white. Right-aligned chevrons indicate drill-down capability.
- **Inputs:** Darker green fill with a 1px border that glows Gold (#FFD700) on focus.
- **Progress Bars:** Used for "Win Probability" or "Possession" stats, utilizing the Red and Blue dynamic accents to represent competing teams.