# Design reference

## Source of truth

- Figma (community file "test prowem"):
  https://www.figma.com/community/file/1710172742393971350/test-prowem
- Screenshots of the two designed breakpoints, for quick reference:
  - `docs/design/desktop.webp`
  - `docs/design/mobile.webp`

The Figma file is the source of truth for layout, spacing, typography, colours, icons, images
and component states. The screenshots are low-resolution previews only.

## Breakpoints

- **Desktop** and **mobile** are designed in Figma.
- **Tablet is not designed.** The finished page still has to look and work well at every width
  in between; how it adapts there is the developer's decision.

## Assets

The images in `public/images/` are low-quality placeholders. Export the real assets (photos,
logos, icons) from the Figma file.

## Interactive parts of the design

The design contains components that are interactive in the real product — for example the
services block, the events list with its filter tabs (a horizontally scrolling list on
mobile), the FAQ and the mobile navigation. In the current implementation these are laid out
as plain stacked boxes.

## Page sections, top to bottom

1. Header with logo, navigation and "Get Started"
2. Hero — "Your club like the pros."
3. "Working with" — partner logos
4. "Explore Prowem's core services up close" — four services
5. "No more paperwork — Time for Prowem" — without / with comparison
6. "Discover events running on Prowem" — filter tabs and event cards
7. "Your event, fully organized by Prowem" — two service cards and "Request a quote"
8. Four key figures (04 / 01 / 100% / 360°)
9. "Ready to start?" call to action
10. FAQ (visible in the mobile design)
11. Footer
