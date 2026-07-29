---
version: 1.0.0
name: QuickBite Delivery
description: A warm, trustworthy visual system for food service and online ordering.
colors:
  primary-orange: "#f97316"
  primary-orange-dark: "#ea580c"
  primary-orange-muted: "#7c2d12"
  accent-red: "#fef2f2"
  neutral-black: "#171717"
  neutral-gray: "#737373"
  neutral-light: "#f5f5f5"
  success-green: "#22c55e"
  bg-white: "#ffffff"
typography:
  headings:
    family: "Inter, sans-serif"
    weight: "600"
    tracking: "-0.025em"
  body:
    family: "Inter, sans-serif"
    weight: "400"
    size: "1rem"
  button:
    family: "Inter, sans-serif"
    weight: "500"
    size: "0.875rem"
  label:
    family: "Inter, sans-serif"
    weight: "500"
    size: "0.75rem"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "80px"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "999px"
components:
  navigation:
    height: "64px"
    background: "rgba(255, 255, 255, 0.8)"
    blur: "12px"
    z-index: "50"
  buttons:
    primary-padding: "14px 32px"
    secondary-border: "1px solid #e5e5e5"
    hover-transform: "translateY(-2px)"
  cards:
    border: "1px solid #f5f5f5"
    shadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)"
    image-aspect: "1/1"
  input:
    padding: "12px 16px"
    bg: "#f9fafb"
    focus-ring: "2px solid #f97316"
motion:
  fade-in: "fadeIn 0.5s ease-out"
  slide-up: "slideUp 0.5s ease-out"
  bounce: "bounce 3s infinite"
---
## Overview
QuickBite is designed to stimulate appetite while providing a low-friction ordering experience. It uses a high-contrast palette of orange and neutral grays to guide users through the food discovery and checkout process.

## Colors
The system relies on an "Appetizing Orange" scale. Primary actions use #f97316, while semantic colors like Success Green are used for ratings and delivery tracking. Backgrounds alternate between pure white and Neutral 50 to define content sections.

## Typography
Inter is the sole typeface, utilized with tight letter-spacing on large headings to create a modern, editorial feel. Weight variation (300 to 600) is the primary method for establishing hierarchy in dense menus.

## Spacing
A strict 4px/8px baseline grid is used. Sections typically feature 80px to 128px of vertical padding to allow large-scale food photography room to breathe.

## Layout
- **Container**: Max-width of 1280px (7xl) with responsive horizontal padding.
- **Grid**: 12-column system, collapsing to 1-column on mobile.
- **Sticky Header**: Fixed at top-0 with a glassmorphism backdrop-blur effect.
- **Sidebar**: Fixed-width (256px) on desktop for menu filtering.

## Elevation & Depth
- **Surface**: Flat backgrounds for menu items.
- **Midground**: Subtle 1px borders (#f5f5f5) for cards.
- **Foreground**: Floated badges and active carts use soft shadows (shadow-lg) and higher z-indices.
- **Floating Badges**: Used to highlight delivery times or active promos over images.

## Shapes
- **Soft Edges**: 12px (lg) and 16px (xl) corners are standard for all cards and images to evoke a friendly, organic brand voice.
- **Action Shapes**: Pill-shaped (full) for badges and medium-rounded (xl) for primary CTA buttons.

## Components
- **Navbar**: Features a centered logo and right-aligned action icons with a notification badge on the cart.
- **Hero Section**: Left-aligned text with an absolute-positioned floating badge over a slightly rotated (2deg) hero image.
- **Menu Grid**: 3-column layout where each card features an absolute-positioned 'Add' button in the bottom-right corner of the image.
- **Cart Sidebar**: A sticky summary card within the checkout flow to keep totals visible during scrolling.

## Motion
- **Micro-interactions**: Scale-up effects (105%) on category hover.
- **Page Transitions**: Slide-up animations for hero content to create a sense of arrival.
- **Feedback**: Immediate icon swap (plus to check) upon adding items to the cart.

## Do's and Don'ts
- **Do**: Use high-quality food photography with object-fit: cover.
- **Do**: Maintain generous whitespace around headings.
- **Don't**: Use sharp 0px corners.
- **Don't**: Overuse the primary orange; reserve it for interactive elements.

## Accessibility
- All interactive text must pass WCAG AA contrast against backgrounds.
- Focus rings are mandatory for keyboard navigation on all inputs and buttons.
- Buttons must have a minimum touch target size of 44px.