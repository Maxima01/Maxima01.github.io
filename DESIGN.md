---
name: Michael Don Alaiza — Portfolio
description: A split-stage portfolio pairing real project interfaces with a readable account of the work.
colors:
  paper: "#eeeeec"
  ground: "#e2e2e2"
  surface: "#d6d6d6"
  ink: "#271f20"
  muted: "#68575a"
  accent: "#7d0c14"
  on-accent: "#eeeeec"
  header-muted: "#f0ced1"
  particle-red: "#ff727e"
  particle-blue: "#70baff"
  particle-purple: "#ce9bff"
  room-ground: "#11100f"
  room-muted: "#c8c3c3"
  room-panel: "#302e2e"
  room-panel-lit: "#514b42"
  room-lever: "#8b8484"
  room-lever-lit: "#eeeeec"
  room-beam: "#e0cfaa"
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
spacing:
  gutter: "clamp(24px, 3.3vw, 56px)"
  wrapper-max: "1500px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.square}"
    padding: "17px 22px"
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

# Design System: Michael Don Alaiza — Portfolio

## Overview

The direction is **split-stage**, seed **688487477**. It retains Epilogue, oxblood, and the existing neutral palette, while separating charcoal reading text from oxblood headings and actions. On this page, Michael's real software interfaces become a persistent project stage beside the account of his work.

The context panel follows the section being read: About, the everyday-software statement, Work, Approach, or Contact. Within Work, its image, title, status, caption, and full-image destination follow the current project. Its project links jump to the matching article. Product facts remain in `PRODUCT.md` and `PROJECT_RESEARCH.md`.

This document describes the implementation in `index.html`, `styles.css`, and `script.js`. The `.impeccable/design.json` sidecar records responsive breakpoints, motion, and component examples. `PROJECT_RESEARCH.md` records the evidence for public claims.

## Colors

Paper is the main reading ground. Gray ground distinguishes the software statement, the tools disclosure, SheetShift, Signal Desk, and the desktop context panel. Surface is the deeper neutral used for image backgrounds and filter hover. Charcoal ink carries prose and muted ink carries status, captions, technology lists, and credits. Oxblood carries headings, links, selected controls, the header, and the contact footer. The header and footer use paper as their foreground. The panel keeps its gray ground across sections and uses oxblood text for the Contact view.

The page declares a light color scheme. Project screenshots retain their own interface colors rather than being recolored to match the portfolio.

The entry room uses scoped `room-*` tokens for its near-black ground, switch surfaces, muted copy, and warm light. These stay inside the introduction and do not change the reading palette. On supported mobile browsers, the browser chrome follows the room ground while the intro is open, then returns to the portfolio theme color when it closes. Edge-to-edge viewports keep the intro, header, page gutters, desktop context panel and reopen control, contact footer, and image viewer clear of display cutouts and home indicators.

## Typography

Epilogue is self-hosted through regular, bold, and black TTF files mapped to their static weights 400, 700, and 900. All three faces are preloaded and use `font-display: swap`. The font license remains in `assets/fonts/OFL.txt`.

Five scale tokens cover small text, body, lead, headings, and display. Body text uses 1.65 leading. Headings use tight tracking and balanced wrapping. The About and software headings use authored line spans at weight 900. Approach and Contact use weight 700. Desktop, tablet, and phone rules adjust display sizes to the available reading width. Project status is visible text.

## Layout

The full-width static header uses solid oxblood with light navigation and a tinted secondary role. A tilted Three.js figure-eight sits beside the wordmark, followed by About, Work, Approach, and Contact anchors. The active section receives `aria-current="location"` from the same reading-position logic as the context panel. The everyday-software statement maps to About. A 2px underline marks the current link and appears on hover or keyboard focus. At 620px and below, the header stacks and the navigation can wrap.

At widths up to 760px, the intro uses normal-flow grid rows with room for the revealed text and the switch. Compact portrait viewports reduce the portrait and type sizes. Short landscape viewports place the identity and controls side by side. The intro can scroll when enlarged text needs additional height.

At a viewport of at least **1100px wide and 760px tall**, JavaScript enables the two-column composition through `.panel-open` unless the visitor has hidden the panel. This enhancement does not depend on `IntersectionObserver`. The left panel takes 42% and the right reading area 58%. The panel is sticky at the viewport top, uses `100vh` with a `100svh` override and a 620px minimum, and has a fixed toolbar/footer around an independently scrollable content area. Inline main screenshots are hidden only while this desktop panel is open.

On smaller or shorter viewports, without JavaScript, or when the visitor hides the panel, each project's original image remains inline. The profile/toolkit and development map each exist as a single DOM node: JavaScript moves them into the panel when open and returns them to their original native disclosures otherwise. The profile disclosure starts closed; the development map starts open. Without JavaScript, both stay in those inline homes. On a direct section URL, the target is realigned after the initial panel layout change so the reflow does not leave the visitor between sections.

The full-width layout uses image/copy columns until 800px, then stacks them. At 620px and below, the header stacks while keeping navigation visible. At 540px and below, project statuses move below titles, galleries and detail columns become single columns, and the contact button spans the reading width. The phone gutter is 22px.

The reading sequence remains **About → software statement → Work → Approach → Contact**. Project order remains **Little by Little → SheetShift → Coach JM Prime → Signal Desk → Osmanthus**. About places the primary “Explore my work” action next to the light-mode aside.

The common wrapper caps at 1500px and uses the shared gutter; the main reading wrappers cap at 1200px on desktop when the panel is closed. In the enhanced desktop reading column, About, project descriptions, and Approach use a single-column flow; supplementary gallery images sit beside their captions. Without that enhancement, About and Approach use wider two-column compositions. Little by Little and Signal Desk retain their initially open screenshot disclosures; the other project disclosures remain closed initially.

## Elevation & Depth

Flat fields of paper, gray, and oxblood distinguish the reading sections, context panel, header, and footer. The image dialog uses a dimmed backdrop and a paper surface to establish modal depth.

## Shapes

Reading surfaces, screenshots, and controls have square corners. The intro portrait has a circular frame and the toolkit portrait is square. The development map uses circular numbered markers, connected branches for data, logic, and connections, and a return path for new learning.

## Components

### Controls and filtering

Buttons are flat oxblood rectangles with paper text, a 56px minimum height, 17px × 22px padding, and a 28px label/icon gap. The contact button reverses those colors. Text links and panel/dialog controls have a 44px minimum interaction height. Filters have a 46px minimum height; panel links have a 48px minimum height. Native disclosure summaries have a 62px minimum height and a plus marker that rotates when open. Their content uses a short row and opacity transition in both directions while preserving native disclosure behavior.

Filters are hidden until handlers bind. Their counts are derived from project `data-status` values. Selecting a filter updates `aria-pressed`, shows and announces the selected category and result count, and updates the panel's project-link visibility before recalculating the current reading section and project. The public-links filter includes pages and sign-in destinations, not only finished live sites. Departing articles fade out before being hidden; `inert` removes them from keyboard and assistive-technology navigation as the exit starts. Newly available articles ease in with a slight rise. Selected filter colors transition with the reading-stage project index; press feedback stays subtle and consistent. Technology stacks are plain informational lists rather than filled tags.

External links that open a new tab use a northeast arrow and an accessible new-tab announcement. Header and case-study links that move down the current page use a downward arrow.

### Context panel

The five views contain the portrait and toolkit (About), practical-software principles (everyday), the current project preview and index (Work), the connected development map (Approach), and conversation links (Contact). About keeps the biography in the reading column. The panel selects the current section against a reading line 28% down the viewport and selects Contact at the document bottom. Changing views resets the panel's internal scroll position and updates its accessible labels. If keyboard focus is inside a view being replaced, it moves to Hide panel.

Hide panel expands the reading area and Show side panel restores it. The preference is stored under `portfolio-panel-hidden` in `sessionStorage` when storage is available. Focus moves to the corresponding show or hide control, and a closed panel is inert. If a resize hides the focused panel control, focus moves to the main reading area. The layout code compensates for section movement during reflow.

The Work view reads its image, alt text, image-link destination and accessible label, title, status, and caption from the existing article. It decodes incoming images before displaying them and ignores superseded requests. A failed preview displays a recovery link to the matching case study. The current project link receives `aria-current="location"`. The 1180×820 Osmanthus screenshots keep their native ratio. During a ratio-changing handoff, the outgoing screenshot uses a contained fit.

### Image dialog and accessibility

Ordinary screenshot clicks open a native modal dialog with the project title, original image, and provenance caption. The linked preview appears while the full image decodes. Each project with multiple screenshots offers the full image sequence from its main preview, including when the case-study disclosure is closed. A failed decode shows a recovery message and leaves gallery navigation available. The counter and live announcement report loading. Previous and Next buttons, Left and Right Arrow keys, and horizontal touch swipes browse the sequence. Touch screens retain vertical scrolling and pinch zoom. Close image, Escape, and backdrop clicks share a short exit motion. Closing restores background scrolling and focuses the opening image link, its visible equivalent, or the main content. The close toolbar stays visible while dialog content scrolls. Modified clicks and visits without the dialog enhancement retain direct image links.

The document uses semantic landmarks, one reading-page heading at level one, a skip link, descriptive image alternatives, and native links and disclosures. Controls have visible 3px focus outlines. Screenshot links and the side-panel scroll region inset the outline to keep adjacent captions clear. The main landmark is programmatically focusable so keyboard visitors can enter the reading flow after the intro or skip link. When the profile or map moves into a hidden panel view during a responsive change, focus returns to the main reading area. Links that open a new tab retain `noopener noreferrer`. Reading content remains available without JavaScript. Relative asset URLs support repository subpaths.

### Motion

The signature movement pairs scrolling text with changing context. Panel views rise 10px over 300ms, and development-map steps rise 10px over 420ms with 45ms staggering. A Work image rises 6px over 280ms with separate title and caption fades. Hiding or showing the panel moves the reading area over 380ms. Reopening adds a 400ms panel arrival. The Contact text color changes over 300ms. Scripted animations use the Web Animations API and cancel when superseded.

After the intro closes, About's authored heading lines enter when they reach the viewport, over 800ms with a 90ms offset for the second line. The software statement repeats this line-entry treatment once; project copy and figures stay still as visitors scroll so the case studies remain easy to scan. The approach connector draws once, while panel views, project handoffs, and the image dialog retain motion that explains a state change. Native disclosures open and close through a 240ms grid-row transition and a 180ms opacity fade; project filtering eases new articles in over 220ms and fades departing articles over 160ms. The image dialog arrives over 300ms with a 12px rise and slight scale, then leaves over 210ms through the close button, Escape, or backdrop.

Buttons and filters scale briefly on press. Link arrows move in the direction of their action on hover, and screenshot links strengthen their underline. Where CSS view timelines are supported, the Contact heading grows from 0.96 to full scale as it enters view.

`prefers-reduced-motion` stops CSS keyframes, travel, scale, and smooth scrolling while retaining brief color and opacity feedback. Scripted movement checks the preference before starting; enabling reduced motion cancels active Web Animations. Scroll reveals disconnect while reduced motion is active and resume only for sections not yet revealed if it is turned off. Forced-colors mode uses system-color focus rings, control borders, and underlines to preserve selected and current states. The panel's content changes and native disclosures remain available without motion. No content depends on a reveal animation for visibility.

### Project facts and imagery

Each project combines an interface capture, description, factual highlights, technology list, and applicable public links. Little by Little, SheetShift, Signal Desk, and Osmanthus are in development. Coach JM Prime is live client work. SheetShift credits its collaborator. Signal Desk identifies its synthetic demo images and links to the public sign-in page. Internal links reveal projects hidden by filtering. Native details disclosures use a plus marker that rotates when open.

Images retain links to their full-size local files, enhanced by the in-page dialog. A visible “View full image” link sits below each screenshot in the context panel, case studies, and galleries. The About preview uses the same placement for its link to Little by Little. Captions identify capture provenance. Gallery frames contain the complete source thumbnail. Links marked `data-full-page` open in a bounded, keyboard-focusable scroll region that starts at the top. The profile photograph comes from Michael's public GitHub profile.

- `assets/images/writing-desk.png`, `story-library.png`, `chapter-context.png`, and `save-history.png` are unmodified images from [Little by Little's public website assets](https://github.com/Maxima01/Little-By-Little/tree/main/public/website). Exact source links and research context are in `PROJECT_RESEARCH.md`.
- `assets/images/sheetshift.png` is a browser capture of the frontend preview built from [SheetShift's public project source](https://github.com/Maxima01/Sheetshift). The on-page caption explicitly states that conversion runs in the native application. This image is not evidence of a browser-based conversion workflow.
- `assets/favicon.svg` is the portfolio's simple vector favicon. Font files are self-hosted; their license accompanies them.
- `assets/images/michael-alaiza.jpg` is the public GitHub profile photograph; its source is recorded in `PROJECT_RESEARCH.md`.
- Tool marks use Simple Icons v14 and Devicon. Source attribution and accompanying licenses are in `assets/icons/`; the monochrome marks supplement visible tool names.

## Do's and Don'ts

- Keep reading text in charcoal, secondary notes in muted ink, and headings/actions in oxblood. Use existing token roles instead of isolated color values.
- Keep real images, provenance captions, project status, and destinations together in their articles; the Work view derives its content from them.
- Preserve the single profile/map nodes, native disclosures, full-image links, dialog focus restoration, reduced motion, and inline fallbacks.
- Keep substantive explanations at body size and maintain the agreed section and project order.
- Do not invent project outcomes, completion claims, credentials, testimonials, or product interfaces. Do not present SheetShift's frontend preview as a browser converter.
- Keep content available with reduced motion and use the established flat surfaces, typography, and square controls.


## Header and Osmanthus extension — 13 November 2026

This is a refinement of the incumbent split-stage design: retain Epilogue, oxblood, section order, square controls, project images, and reading interactions. The requested red header and animated eight are intentional exceptions to generic gradient and continuous-motion warnings.

Unslop audit: the old header shared its background with the body; the name and navigation lacked a distinct surface; the project count omitted Osmanthus. No replacement visual world is needed.

Direction: a portfolio for clients and hiring managers; practical, curious, exact; local software and visible working interfaces; richness in the real project images and red header; the tilted red/blue eight is Michael's requested signature.

Spacing and layout use an inner 1500px wrapper, a 116px desktop header and a compact two-row header on narrow viewports. Light navigation stays visible at all widths with 44px link targets. Color remains within the existing red family; no gradient text, floating navigation, extra badges, or decorative project cards were added. Copy distinguishes implemented Osmanthus features from later work. Existing typography and the reading layout remain intact.

The figure-eight uses a locally vendored Three.js 0.180.0 renderer with a transparent canvas, small spheres, and tapered trails. The two particles briefly mix to purple near the crossing. Its module waits until after the intro is dismissed or bypassed and the header is near the viewport, then uses `requestIdleCallback` with a 1.2-second bound, or a short timeout fallback, so deep links avoid loading an offscreen effect and the first reveal keeps priority. Under reduced motion, the inline SVG remains visible without initializing the renderer; pending setup is canceled, module evaluation rechecks the preference before creating WebGL, and turning motion back on after entry schedules it when the header is near view. The first canvas frame and inline SVG crossfade; if WebGL is unavailable or lost, the static SVG remains visible. Clicking the mark pauses or resumes it; its accessible name stays stable, with the pressed state indicating whether it is playing. Animation stops when the header is offscreen or the page is hidden, and handles page-cache restore. Blue and purple are confined to this requested mark.

Osmanthus is the fifth project and participates in the existing development filter, panel index, preview, and image dialog. Three real desktop captures show the current behavior, timeline, and inspection views. The article labels the preliminary foundation and synthetic sample, with source/build-status links. Rust, Slint, SQLite, regression testing, and local data workflows are supported toolkit additions.

Unslop workflow credit: Damir Sokolovsky (@heydamir), https://heydamir.design/unslop, CC BY 4.0. No generated image or image prompt was used.

Verification: the final build checked 74 local references and five JavaScript files. Browser checks passed for 1440, 768, 390, and 320px layouts; particle movement, pause/resume, reduced motion, WebGL loss, no-script mode, five-project filtering, Osmanthus panel preview, and image dialog. No browser exceptions or failed resources were observed. The broad taste inspector flagged existing panel dividers, closed-disclosure text heuristics, zero CSS motion with the machine's reduced-motion preference, and the expressly requested gradient. These results are not claimed as a clean global style audit. The newer remote README cleanup is preserved.

## Entry and case-study refinement — 16 November 2026

The first visit in a browser tab opens on a dark room scene with a quiet field of drifting Three.js dust when motion is allowed. The atmosphere caps its full-screen rendering at 30 frames per second to keep the ambient movement light on GPU work. The two local Three.js module files total about 720 KB. The intro effect import waits for browser idle time, with a 600ms maximum and a 120ms timeout fallback, to prioritize the initial render; a pending request is canceled if the visitor skips or turns on reduced motion before it starts. The header mark lazily loads the same modules later when motion is allowed, so this defers the shared work rather than removing it from motion-enabled visits. The atmosphere loads only while the intro is shown and motion is allowed, so direct section links, repeat visits, and reduced-motion sessions skip its setup. Once the intro closes, its renderer, geometry, and materials are disposed so the reading experience no longer retains the scene's GPU resources. If reduced motion changes while an import is pending, module entry points recheck the preference before creating WebGL; turning motion off while the intro is open cancels a pending idle request, while turning it on later schedules the atmosphere then. The header mark also keeps its inline SVG and skips Three.js setup under reduced motion, then loads if motion is turned back on after entry. The accessible switch first lights the room and reveals Michael's name and existing introduction in a short stagger; its next press dims the light, then fades into the portfolio. Each switch press plays a short, quietly synthesized mechanical click directly from the light switch action. The click uses a brief filtered-noise transient, starts only in response to the visitor's switch press, and is skipped silently if Web Audio is unavailable. The portrait uses a warm, flat frame instead of a colored halo. The Skip intro button shows an Esc key cue and exposes Escape as its keyboard shortcut; direct section links bypass the intro, and a session marker prevents it from repeating after entry. If JavaScript is unavailable, the intro stays hidden and the portfolio remains readable.

The full-screen intro is announced as a modal dialog with a short instruction; Tab stays among its available controls until the visitor enters or skips.

At short mobile heights, the intro switches to a compact side-by-side layout so the name, light switch, and skip action stay visible without competing for the same space. Below 371px wide, the portrait yields to a single-column name and introduction so the short-height controls do not force the name to wrap awkwardly.

The intro also compacts on short landscape displays. Its controls stay anchored inside the viewport, and narrower landscape widths reserve a separate column for the controls to keep them clear of the introduction.

Unrelated wandering cat drawings have been removed so the real project images and writing carry the visual interest. The switch sound belongs to the intro and its audio context closes after the visitor enters the portfolio.

Native profile, project, and approach disclosures now ease their content open and closed through a short grid-row and opacity transition. Their native `<details>` controls remain usable without JavaScript.

The About heading now states the work directly, and the real Little by Little writing desk appears in the opening section for phone visitors. The five case studies carry compact role, decision, and evidence notes drawn from the existing project record. The repeated process list is replaced by an Osmanthus example about stable process identities and evidence links.

The desktop split is 42/58 and the fixed panel uses the existing neutral ground; its content scrolls independently without pulling the reading page along. The requested red header, contact field, and figure-eight remain. Switching project previews crossfades the real screenshot and its title, status, and caption with a short vertical movement. The approach connector draws once before a single staggered entrance for its steps. Both interactions honor reduced motion. The image viewer fits landscape screenshots to the viewport and gives tall full-page captures a bounded, keyboard-focusable scroll region.

No new contact details or résumé file were present in the project, so contact continues to use the existing LinkedIn, GitHub, and Discord destinations. No new images or invented outcome claims were added.

## Case-study scannability — 16 November 2026

Removed the repeated role, decision, and evidence rows from each project. Those facts remain in the introductions, highlights, screenshot captions, credits, and existing build disclosures; this shortens the reading path and removes the repeated template from the work section.

## CSS capability fallbacks — 16 November 2026

Added `vh` fallbacks before `svh` for the intro layout, compact controls, sticky panel, and image viewer so older browsers retain their viewport sizing while current mobile browsers keep the safer small-viewport behavior. Added solid-color fallbacks before `color-mix()` for the toolbar hover, development-map branch, and image-dialog backdrop.

## Motion rendering budget — 16 November 2026

The header's figure-eight mark now caps rendering at 30 frames per second, matching the intro atmosphere's budget and avoiding full-refresh-rate WebGL work for a small decorative control. Both effects allow half a millisecond of frame-timestamp tolerance so rounding on a 30 Hz display does not drop alternate frames.

## Typography loading — 16 November 2026

Preload Epilogue's regular weight alongside bold and black because it styles the intro controls and body text from the first render, reducing the fallback-font swap on initial display.

## Intro sound timing — 16 November 2026

Schedule the synthesized switch click after a suspended audio context resumes. A pending click is discarded if the intro is skipped before audio becomes available; the click tied to the second switch press may finish during the transition.

## Intro switch sound — 16 November 2026

Remove the separate sound control and play a quiet, filtered-noise mechanical click directly from each light-switch press. If Web Audio is unavailable, the switch still works silently.

## Preview image fallback — 16 November 2026

If a project preview fails to decode, keep the project title and details in sync, replace the broken image with a clear status, and link to the matching case study. Mark the preview figure busy while an image is preparing, show a brief loading layer over the current image, and clear the state if its project is filtered away. If the failed preview held keyboard focus, move focus to its case-study recovery link.

## Back-to-top focus — 16 November 2026

Make the header programmatically focusable so the footer's Back to top link returns both scroll position and keyboard context to the start of the page, matching the existing skip-link behavior. A compact focus ring on the wordmark makes that return visible without outlining the full header.

## Intro copy — 16 November 2026

Give the light-switch intro its own focus line about how Michael approaches a problem, keeping it distinct from the main portfolio headline while preserving the same accessible text for screen readers.

## Desktop intro composition — 18 November 2026

At the wide desktop breakpoint, center the identity and light switch within a width-capped scene so the portrait, copy, and control feel related across large displays. The identity reveals toward the left from the switch; phone and short-landscape layouts retain their existing vertical and compact compositions. The desktop context panel now rises with the page's reading direction when its section changes. Both transitions continue to honor reduced motion.
