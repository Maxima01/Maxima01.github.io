# Three directions for Michael Don Alaiza

[Compare the drafts](index.html) · [Current portfolio](../index.html#top)

**I’d choose [Imprint](imprint.html).** The first cover shows a house by the sea with pages flying past it. Open the cover and the same house appears in the manuscript title inside Little by Little. That small connection gives a visitor a reason to remember what Michael builds. The burgundy ink and the figure eight keep a recognizable part of the current site.

## How to choose

| Draft | Best fit | Try this | Tradeoff |
| --- | --- | --- | --- |
| [Imprint](imprint.html) | A personal site with a distinct visual identity | Turn the covers, then select a project from the desktop index. | The generous project images take more scrolling. |
| [Screening Room](screening.html) | Showing the range from local tools to a survival game | Drag the filmstrip. Open a screenshot halfway along one of the rows. | The richest opening also loads the most artwork. Some screenshots sit beyond the right edge. |
| [Waterline](waterline.html) | Explaining the value of local-first software | Move the pink boundary through the words. Tab through project names to change the preview. | The first screen makes a specific promise about offline work. Client sites and the game come later. |

Use the **Desktop** and **Phone** controls to compare the same size across all three drafts. In a project, swipe or press the arrow keys to browse captures. Escape or Back returns to the page. Each project has a **Full case study** link to the current portfolio. **Full image** opens the original file.

## What changed

The existing studio introduces Michael with a light switch. On a first visit, a visitor can skip the sequence or use the switch twice. Each draft puts Michael’s work one click away from the first screen. I kept the figure eight and explored a fixed palette for each draft. The original intro, clock-based theme, orbit animation, detailed timelines and development map remain in the current portfolio.

The six projects use the same underlying data in all drafts. Each short study gives the purpose, status, tools, actual product captures and available links. The SheetShift preview credits glavin. Signal Desk identifies its sign-in page and synthetic demo. Osmanthus describes its local build, and Illusion World stays labeled as an alpha. The three existing contact channels remain available.

## Design references

- [Niccolò Miranda’s paper portfolio](https://www.niccolomiranda.com/) suggested treating a name and an image as a single printed composition. Imprint draws its covers from the projects themselves.
- [Brittany Chiang’s portfolio](https://brittanychiang.com/) puts role, project context and technical details close to one another. [Paco Coursey’s project descriptions](https://paco.me/) informed the short summaries.
- [Kyle Johnson’s portfolio on One Page Love](https://onepagelove.com/kyle-johnson) informed the choice of a visual browse mode and a faster project index. [Bruno Simon’s portfolio](https://bruno-simon.com/) inspired an exploration mode that leaves a direct route to the work.
- [Hoverstat.es](https://www.hoverstat.es/) inspired the experiment with a single movable line of color. The headline uses one text layer. Its ink reverses only against the two chosen solids.

## Artwork and type

The twelve new images in `prints/` and `stills/` are AI-generated editorial illustrations created for these drafts. The six subjects are a manuscript by the sea, a spreadsheet, training equipment, a signal receiver or tower, an osmanthus branch, and a mage. Each appears in two interpretations. They can be replaced independently. The interface galleries use the portfolio’s 20 existing captures, and the portrait is Michael’s existing GitHub photograph. The live portfolio references contributed no images, code or copy. I used stills because the available evidence is a set of screenshots.

The portfolio’s [project research](../PROJECT_RESEARCH.md) records image credits and project sources. The drafts bundle [Unbounded](https://fontsource.org/fonts/unbounded), [Onest](https://fontsource.org/fonts/onest), [Archivo](https://fontsource.org/fonts/archivo) and [Newsreader](https://fontsource.org/fonts/newsreader) as variable WOFF2 files with their SIL Open Font License texts in `fonts/`.

## Design review

The original first-visit inspection found the studio before the main headline. An inspection past the intro flagged the number of small labels, rules on disclosures and a toolkit heading inside a closed section. I treated those as signals about reading effort. The longer material stays accessible from each short study.

I scored the final desktop, tablet and mobile renders on a ten-point scale. The totals weight design at 40%, usability at 30%, creativity at 20% and content at 10%. These are my judgments.

| Draft | Design | Usability | Creativity | Content | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Imprint | 8.5 | 8 | 8.5 | 9 | **8.4** |
| Screening Room | 8 | 8.5 | 8 | 9 | **8.25** |
| Waterline | 8 | 8 | 7.5 | 9 | **8.0** |

The three starting compositions came from the design-taste-frontend skill. **The pinned poster** (seed 557266958) exchanged a team portrait sequence for one portrait and personal details. **The contact sheet** (seed 1621763917) exchanged a book-spine index for six screenshot rows and team tiles for a solo portrait. **Type and nothing else** (seed 1959564016) exchanged a form for the existing contact links because the site has no form backend. Newsreader replaced Sentient so all four fonts could be distributed locally with their licenses.

The final visual checks at 1440, 768 and 390 pixels reported no failures. The remaining warnings concern the deliberate absence of video, the length of Imprint’s sticky index, the horizontal galleries in Screening Room and Waterline’s two-color text effect.

I checked 58 window sizes per draft in Chrome, from 320 × 568 to 2560 × 1440. I also tested reduced motion, keyboard and touch controls, filters, history, offline previews and the fallback links with JavaScript disabled. Automated accessibility scans found no violations in the states tested. A physical-device and screen-reader review would still be useful before publishing.

The comparison is local. The production build continues to use the current homepage. Before publishing a choice, remove the comparison links, keep the detailed project pages reachable, and confirm that the first-person descriptions still match your work.
