---
name: CryBaby
description: The website of a small notebook for crying, in the app's own flat Daylight look.
colors:
  coral: "#FF5645"
  coral-edge: "#CF3325"
  sky: "#FFD056"
  sun: "#FFE596"
  sea: "#8FD0F3"
  pale-sea: "#D9F0FB"
  lilac: "#EDE3FA"
  badge-coral: "#FF7A6B"
  night: "#123B4E"
  night-button: "#1F5F78"
  night-button-edge: "#0A2330"
  tile: "#FFF5D9"
  tile-chosen: "#FFDD7D"
  ink: "#0B2733"
  soft: "#486471"
  foam: "#EAF6FB"
  line: "#DCEAF1"
  white: "#FFFFFF"
  white-edge: "#C9DAE3"
  field-line: "#7F97A3"
typography:
  display: { fontFamily: "Figtree, system-ui, sans-serif", fontSize: "clamp(2.75rem, 6.2vw, 5.5rem)", fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.03em" }
  headline: { fontFamily: "Figtree, system-ui, sans-serif", fontSize: "clamp(2.125rem, 4.6vw, 3.75rem)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.03em" }
  title: { fontFamily: "Figtree, system-ui, sans-serif", fontSize: "1.25rem", fontWeight: 700 }
  lead: { fontFamily: "Figtree, system-ui, sans-serif", fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)", fontWeight: 400, lineHeight: 1.42 }
  body: { fontFamily: "Figtree, system-ui, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.5 }
  label: { fontFamily: "Figtree, system-ui, sans-serif", fontSize: "1rem", fontWeight: 600, lineHeight: 1.15 }
rounded:
  small: "16px"
  button: "20px"
  tile: "22px"
  page: "32px"
  sheet: "40px"
spacing:
  tile-gap: "12px"
  gutter: "20px"
  section: "clamp(72px, 10vw, 136px)"
components:
  button-primary: { backgroundColor: "{colors.coral}", textColor: "{colors.ink}", rounded: "{rounded.button}", padding: "10px 26px", height: "56px" }
  button-white: { backgroundColor: "{colors.white}", textColor: "{colors.ink}", rounded: "{rounded.button}", padding: "10px 26px", height: "56px" }
  button-night: { backgroundColor: "{colors.night-button}", textColor: "{colors.foam}", rounded: "{rounded.button}", padding: "10px 26px", height: "56px" }
  button-small: { backgroundColor: "{colors.white}", textColor: "{colors.ink}", rounded: "{rounded.small}", padding: "6px 20px", height: "46px" }
  tile: { backgroundColor: "{colors.tile}", textColor: "{colors.ink}", typography: "{typography.label}", rounded: "{rounded.tile}", padding: "14px 6px 12px" }
  tile-chosen: { backgroundColor: "{colors.tile-chosen}", textColor: "{colors.ink}", rounded: "{rounded.tile}" }
  field: { backgroundColor: "{colors.white}", textColor: "{colors.ink}", rounded: "{rounded.small}", padding: "12px 16px" }
---

# Design System: CryBaby

## Overview

**Creative North Star: "Daylight"**

The site wears the app's own look, called Daylight: whole regions of flat colour, flat drawings, and controls that press. Dewy, a blue logbook, and the small pictures are the app's drawings, copied as code into `src/art/`. The badges are the app's too, in `public/art/`. Styles are plain CSS in `src/app/globals.css`. There is one theme and no dark mode.

**Key Characteristics:**
- One flat colour fills each region, edge to edge.
- Dark ink text on every light and bright colour.
- Buttons and tiles sit on a deeper flat edge and sink when pressed.
- What you choose changes the pictures: water rises, weather clears.

## Colors

### Primary
- **Coral** (coral): the main button and the slider's fill. Its edge is the deeper coral, which also marks list numbers and bullets.

### Secondary
- **Sky yellow** (sky): the top of every page and the last call to get the app. A paler yellow (sun) draws the sun.
- **Sea blue** (sea): the water and the region under it.

### Tertiary
- **Lilac**, **badge coral**, **pale sea** and **night**: one home-page region each, for looking back, badges, privacy and hard moments.
- **Picture tints**: reason tiles use a pale tint matched to their picture: blue #DCEAFB, purple #F4E4F8, red #FCE0DB, yellow #FFF0C4, green #D9F1E3.

### Neutral
- **Ink**: text, focus rings, phone frames, the ring on a chosen tile. **Soft ink** (soft): quieter text on white only.
- **Foam**: text on night. **Line**: dividers and ruled paper on white.

**The Ink Rule.** Text is ink, or soft ink on white. On night it is foam or a slightly deeper pale blue. Coral buttons carry ink, not white.

## Typography

**Font:** Figtree for everything, loaded through `next/font/google` (with system-ui, sans-serif).

The app's own typeface is paid and this repository is public, so its files must never be added here. Figtree is the free stand-in, served by the site itself.

- **Display** (800): the page's one main heading.
- **Headline** (800): one per region.
- **Title** (700): questions and the legend above the reasons.
- **Lead**: the paragraph under a heading, at most 34 characters wide (44 on badges).
- **Body**: everything else. Reading pages use 1.125rem at 1.6, at most 66 characters wide.
- **Label** (600): tiles. Buttons are 700 at 1.125rem, or 1rem when small.

## Layout

Content sits in a centred column, at most 1200px wide with a 20px gutter; questions and reading pages use 820px. Regions fill the full width, and most use the section spacing. Two-column regions pair words with something to look at or try.

- **1100px and below:** the QR code goes away.
- **801 to 960px:** the second hero cloud is hidden.
- **800px and below:** one column. Dewy moves under the headline, amounts go from six columns to three, reasons from four to two with picture beside word, and the badges switch to a tall drawing.
- **359px and below:** reasons in one column, store buttons stacked, first cloud hidden.

## Elevation & Depth

Flat. There are no blurred shadows, no 3D and no colour fades. Regions meet at plain colour changes, a wave or a rounded sheet.

**The Edge Rule.** The only depth is a solid 4px edge under things you press, in a deeper shade of the same colour. Nothing that cannot be pressed gets one.

**The Sink Rule.** Pressing moves the control down 4px and removes the edge. Buttons go down in 90ms and come back in 160ms; tiles take 160ms.

## Shapes

Rounded and simple: 16px for small buttons and fields, 20px for buttons, 22px for tiles, 32px for the notebook page, 40px for the top of the slider sheet. Suns, slider thumb and breathing rings are circles. Dividers are 2px. The notebook page is turned 2 degrees.

## Components

### Buttons
Coral for the main action, white for the second, night blue on the night region. Hover brightens by 5%, only on devices that hover. Focus is a 3px ink outline (pale yellow on night). Disabled drops to 55% opacity.

### Tiles
Real radio buttons under a picture and a word. A chosen tile stays sunk with a 3px ink ring, and its picture grows by 12%. Amount tiles also turn deeper yellow.

### Slider
A real range input, drawn as an 18px track with a white 48px thumb ringed in ink. The thumb stays under the finger and the scene follows a little behind. It settles on one of five steps, and arrow keys move one step. The current step is always written out.

### Fields and questions
White with a 2px grey-blue outline and a label above, on the account deletion page. Questions on the home page are native disclosure rows, one open at a time, with a drawn chevron that turns.

### Dewy and motion
Dewy is decoration for screen readers; nearby text carries the meaning. A chosen amount drops a tear and raises the water. The slider drives Dewy's face, the sky, sun, clouds and rain together. Badges wake a row or column at a time on scroll, where the browser supports it; elsewhere they are simply awake. Breathing takes ten seconds: four in, six out.

**The Still Rule.** With reduced motion on, all animation and transitions stop, but every choice still shows its result at once. The falling tear is hidden, rain stands still, badges are awake, and both breathing words show together.

## Do's and Don'ts

### Do:
- **Do** use the app's drawings, and copy them again when the app changes them.
- **Do** keep native inputs, links and disclosure rows under the drawn controls.
- **Do** keep a visible focus outline on everything that can be reached by keyboard.
- **Do** give every new movement a still version that says the same thing.

### Don't:
- **Don't** add the app's paid typeface to this repository.
- **Don't** add 3D, realistic textures, blurred shadows or colour fades. The one CSS gradient has hard stops and only draws ruled paper.
- **Don't** put a pressable edge on something that does nothing.
