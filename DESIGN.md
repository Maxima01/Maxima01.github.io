---
name: Michael Don Alaiza — Portfolio
description: A dark studio introduction and a day-to-night portfolio built around real software interfaces.
colors:
  paper: "#f7f5ef"
  ground: "#ede9e2"
  surface: "#dfdad1"
  ink: "#231c1d"
  muted: "#5c5553"
  accent: "#831b29"
  on-accent: "#f7f5ef"
  header-muted: "#f0ced1"
  particle-red: "#ff727e"
  particle-blue: "#70baff"
  particle-purple: "#ce9bff"
  room-ground: "#080a0d"
  room-muted: "#aeb5bd"
  room-beam: "#a3d5e6"
typography:
  display:
    fontFamily: "Epilogue, Arial, sans-serif"
    fontSize: "clamp(3.5rem, 6.5vw, 6rem)"
  heading:
    fontSize: "clamp(2rem, 3.1vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.08
  lead:
    fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)"
  body:
    fontFamily: "Epilogue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontSize: "0.875rem"
rounded:
  square: "0px"
  round: "100px"
spacing:
  gutter: "clamp(24px, 3.3vw, 56px)"
  wrapper-max: "1500px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.square}"
    padding: "17px 22px"
  button-cover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.round}"
    padding: "14px 22px"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.accent}"
    rounded: "{rounded.square}"
    padding: "17px 22px"
  filter-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.square}"
    padding: "12px 14px"
---

# Design System for Michael Don Alaiza’s Portfolio

## Overview

**Split-stage**, seed **742896876**. The dark-room introduction reveals Michael on a monitor. His real software interfaces lead the portfolio cover and accompany the case studies. Prospective clients and hiring managers can see what he builds, browse projects, and follow a case study to the source or public site.

Epilogue, oxblood, and the tilted figure-eight identify the portfolio.

## Colors

Warm paper, charcoal text, and flat surface changes give the project screenshots visual emphasis. Oxblood defines the masthead, contact section, primary actions, and selected states. Muted ink carries captions, statuses, and credits. The dark studio uses its own room tokens. Each cover screenshot sits on a flat color field.

## Typography

The monitor pairs Michael’s portrait with his name in bold Epilogue. The cover uses bold Epilogue for its two-line heading. Case studies use smaller headings and body copy at 1rem with generous leading. Captions and controls share the small type role.

## Layout

The unlit room first shows a physical rocker switch and a skip control. The monitor lights up above the rocker, with a side-by-side layout for short landscape viewports. The portfolio cover spans the full reading width and pairs Michael’s introduction and work link with a project image, title, and category. The profile and toolkit stay in a native inline disclosure at every width.

After the cover, the page continues through the everyday-software statement, Work, Approach, and Contact. Main navigation tracks the reading section. The sections and case studies use the same gutter, with project order following Little by Little, SheetShift, Coach JM Prime, Signal Desk, and Osmanthus.

At a minimum viewport of **1100px wide and 760px tall**, the sticky context panel occupies 42% and the reading area 58%. The panel follows the statement, current case study, approach, and contact section. Scrolling continues in the main page when the panel reaches its scroll boundary. Hiding or restoring the panel keeps the visitor at the same reading position and remembers the preference for the tab. Project images and disclosures stay inline at every width.

The development map follows an offline draft in Little by Little through five decisions. The steps sit beside the selected diagram when the available width allows and stack above it in narrower layouts. The map stays inside its inline disclosure, and the side panel links to it. Each diagram also has a text explanation.

## Shapes

Screenshot fields and reading surfaces use square corners. The studio has a rectangular rocker switch. The cover action is rounded. The carousel arrows are circular 44px controls.

## Components

**Studio switch.** The first unlinked visit in a tab opens the studio. A narrow blue glow expands from the middle of the display. Michael’s portrait, name, role, and introduction fade in as the light settles. Reduced motion shows the identity without the animated reveal. The second press dims the screen as the room fades into the portfolio. Skip intro and Escape enter directly, as do section links and later visits in the tab. The switch plays a short synthesized click. On HTTP visits, Three.js lights softly drifting dust behind the screen when motion is allowed. The monitor’s glow also works directly from a local HTML file. The query string `?intro=1` replays the opening in a returning tab. Keyboard focus stays inside the intro until exit.

**Cover project feature.** Previous and Next slide the incoming and outgoing project screenshots in the direction of travel. The caption follows the selection, and the image and title link to the same case study. Reduced motion switches the project immediately. Little by Little is the initial view and the fallback without script.

**Theme switch.** The header rocker mirrors the studio switch. The portfolio starts in Light from 6 a.m. to 6 p.m. on the visitor’s device clock and uses Night outside those hours. A manual choice stays saved until the visitor selects Auto. The studio retains its own lighting.

**Reading motion.** The main page and context panel use native scrolling. Headings and project images settle into place once as they come into view. Disclosures animate both ways while preserving their native keyboard behavior and open immediately with reduced motion.

- Filter counts come from project status data. Selection updates the pressed state, announces the results, and synchronizes the panel index. A case-study link can reveal a filtered project.
- Full-image links work directly and open the in-page image viewer when supported. Galleries support buttons, keyboard arrows, and horizontal swipes. Closing returns focus to the opener or an available equivalent. Tall captures scroll inside the viewer.
- The header’s figure-eight plays automatically while visible. A reduced-motion preference slows each orbit to 18 seconds. The same button pauses or resumes either version. Direct-file visits and browsers without WebGL draw the orbit in inline SVG.

## Do's and Don'ts

Use actual project captures with source captions. Keep the toolkit, project disclosures, and direct image links available without JavaScript.

### Imagery and attribution

- The entry monitor is drawn in CSS. Its edge-to-edge glass emits cool light into the surrounding room as Michael’s portrait appears.
- `writing-desk.png`, `story-library.png`, `chapter-context.png`, and `save-history.png` are unmodified [Little by Little project assets](https://github.com/Maxima01/Little-By-Little/tree/main/public/website).
- `sheetshift.png` captures the frontend preview built from [SheetShift’s public source](https://github.com/Maxima01/Sheetshift). The linked desktop application and CLI perform conversion locally.
- Captions identify project screenshots and synthetic demo data. [Project research](PROJECT_RESEARCH.md) records exact URLs, provenance, and project status. The portrait comes from Michael’s public GitHub profile.
- Epilogue is self-hosted with its license in `assets/fonts/OFL.txt`. Tool icons come from Simple Icons and Devicon, with licenses in `assets/icons/`.
- Unslop workflow by [Damir Sokolovsky](https://heydamir.design/unslop), CC BY 4.0.
