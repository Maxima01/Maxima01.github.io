# Portfolio content research

The original public repository review took place on 8 November 2026. The release, deployment, and screenshot checks below were refreshed on 21 November 2026.

## Project timelines reviewed on 18 December 2026

The timelines cover selected edits and build checks in chronological order. Each **View commit** link goes to a public revision. Those entries use the UTC author date from GitHub. Local project records use the calendar date in the project notes or the local checkout (UTC+8). “By” marks a feature visible in a dated snapshot when its first implementation date is uncertain. Dates describe the work recorded here and do not imply a public release.

| Project | Evidence for the timeline |
| --- | --- |
| [Little by Little](index.html#writing-development) | The [public history](https://github.com/Maxima01/Little-By-Little/commits/main/) covers the initial editor, external backups, optional sync, Windows packaging, session handling and CI. The local 28 November revision changes browser draft recovery and adds a regression test. |
| [SheetShift](index.html#sheetshift-development) | The [initial build](https://github.com/Maxima01/Sheetshift/commit/6df271fb705eb9189c0530017bd2fc4a87d053c4) already supported scripted conversion. The 18 October edit added an interactive terminal. The 19 October guide and 22 October integration show the remaining changes. |
| [Coach JM Prime](index.html#coach-development) | The client's private edit history and dated QA record cover the initial site, supplied copy and photos, the 16 October story revision, year comparison, video integration and search metadata. The 8 November screenshot date remains in the image caption. |
| [Signal Desk](index.html#signal-development) | The 27–28 October browser checks, 31 October migration record, 1–2 November deployment notes and 8 November matching tests distinguish local demo work from hosted data imports. The full hosted watchlist journey remains unconfirmed. |
| [Osmanthus](index.html#osmanthus-development) | The [13 November baseline](https://github.com/Maxima01/osmanthus/commit/405a8160fcbe085d37c404130484c595ca565bcf), 14 November installer tests, 19 November renders, 27 November build record, 28 November inspection fixtures and 30 November local capture checks establish the sequence. The later local work extends the public snapshot. |
| [Illusion World](index.html#illusion-world-development) | The earlier portfolio's dated browser build notes, December source history and playtest records cover both mage paths and enemy behavior. The 13 December integration report, 14 December test record, 15 December Godot checklist and 16 December browser playtest cover the later changes. Test results refer to those builds. |
| [ASCII Flowers](index.html#flowers-development) | A [single public revision](https://github.com/Maxima01/flowers-ascii/commit/85a5f03378b3549128bd84a12d851419c5a33965) contains the glyphs, bouquet animation and reduced-motion behavior. |
| [Project Osiris](index.html#osiris-development) | Local API, CLI, review and export tests and the prototype guide all date to 28 October. The three parts share one date. |
| [Diary of Infinite Regression](index.html#regression-development) | The 23 October campaign notes and captures, 24 October saved place and movement configuration, 25 October art notes and 28 October journal and combat records document the local Roblox build. |
| [CC15 Password Manager](index.html#cc15-development) | The [archived fork's history](https://github.com/Maxima01/CC15_Password_Manager/commits/main/) tracks the [original team's project](https://github.com/GeorgeJoseMontano/CC15_Password_Manager). The entries describe shared changes without assigning individual credit. |

To extend a timeline, add its dated entry to the corresponding ordered list in `index.html`. Check the diff or dated build record, write a short description of the change and use an ISO calendar date in `time[datetime]`. Only link to public revisions. The directory dates and counts come from those lists, with no network requests at page load.

## Public-claim review — 21 November 2026

- **Profile and contact.** The public profile reports the full name, handle, 2025 Information Technology graduation, local-first work, QA focus, and learning interests. It also lists the same LinkedIn and Discord destinations as the portfolio. Education and personal preferences are self-reported. Michael confirmed his development approach and the design and AI tools he uses. [GitHub profile README](https://github.com/Maxima01/Maxima01)
- **Little by Little.** The landing page and `/app` both returned HTTP 200 and rendered in Chrome. The writing desk opened to its public first-run screen. The public README documents local saves, version recovery, automatic desktop backups, optional account-based cloud saves, and desktop and web exports to PDF, EPUB, and Word. The Windows packaging guide describes how to build an installer. The public GitHub Releases list was empty and the documented download manifest returned HTTP 404. The portfolio describes desktop functionality without promising an installer download. The four screenshot blob hashes match the upstream files. [Project site](https://little-by-little-delta.vercel.app/) · [Writing desk](https://little-by-little-delta.vercel.app/app) · [Source](https://github.com/Maxima01/Little-By-Little) · [Desktop release guide](https://github.com/Maxima01/Little-By-Little/blob/main/DESKTOP_RELEASE.md)
- **SheetShift.** The public README documents a shared Rust conversion engine, native desktop and CLI operation, local batch conversion, editable previews, and SQLite history. The PDF path uses the text layer and table geometry. The repository description credits glavin. The public release list was empty and the repository homepage field was blank. The existing capture demonstrates the frontend preview and the portfolio identifies where conversion runs. [Repository and attribution](https://github.com/Maxima01/Sheetshift) · [Scope and roadmap](https://github.com/Maxima01/Sheetshift/blob/main/docs/GAPS.md)
- **Coach JM Prime.** The live homepage returned HTTP 200 and rendered the coach's story, FAQs, and direct TikTok links. The supplied README and static build document the dated comparison, gallery fallbacks, Cloudflare Workers hosting, and a restored version of a supplied portrait. GitHub repository metadata confirms the source is private. The portfolio captions the 8 November site capture and describes the website work. [Published site](https://coachjmprimefitness.md01.workers.dev/)
- **Signal Desk.** The public URL returned HTTP 200 and rendered a password sign-in page. The supplied project README and deployment record document the approved-account policy, verified email, authenticator step, selected cryptocurrency quotes, and daily ECB reference rates. The same record marks the full hosted sign-in and watchlist journey as pending. The five captures are local demo views with synthetic data. [Public sign-in](https://signal-desk-nopklsq.netlify.app/)
- **Osmanthus.** The public 13 November 2026 source snapshot documents replay, read-only file inspection, and SQLite history. Its build notes record 11 core regression tests and one desktop rendering test passing. The public release list was empty during this review. The portfolio case study also describes a separately verified local build dated 28 November, documented below. [Repository](https://github.com/Maxima01/osmanthus) · [Public baseline build notes](https://github.com/Maxima01/osmanthus/blob/405a8160fcbe085d37c404130484c595ca565bcf/docs/BUILD_STATUS.md)

## Michael Don Alaiza / Maxima01

Public profile: <https://github.com/Maxima01>
Source: <https://github.com/Maxima01/Maxima01/blob/main/README.md>

Rechecked through the GitHub connector on 9 November 2026 for the context-panel update: full name, public handle, IT graduation class of 2025, local-first focus, QA, and learning interests. The brief history summarizes these public facts without inventing employment or dates. The public profile photo was downloaded without editing from <https://avatars.githubusercontent.com/u/101929703?v=4&s=320> to `assets/images/michael-alaiza.jpg`. No private contact details were added.

The tool logos were downloaded on 9 November 2026 from Simple Icons v14 and Devicon. `assets/icons/ATTRIBUTION.md` records their sources, and both libraries' licenses are included alongside the assets. The page renders the logos in monochrome through CSS and retains visible tool names. It makes no runtime requests to GitHub or icon CDNs.

- Self-description: aspiring software developer, systems engineer, AI native development.
- Builds practical, local-first software focused on web development, cross-platform experiences, and thoughtful quality assurance.
- Interested in turning everyday problems into useful, private, straightforward tools.
- Works with TypeScript, JavaScript, and React Native; profile stack also includes React, HTML, CSS, and Git.
- Reports experience in QA testing and quality-focused development.
- Information Technology graduate, class of 2025.
- Currently learning Rust, Python, and C# (avoid presenting these as equal proficiency to the main stack).
- Public personal detail: develops in light mode.
- LinkedIn: <https://www.linkedin.com/in/michael-don-alaiza-b566ab263/>
- Discord profile: <https://discord.com/users/413614576672964608>

### Profile update on 9 November 2026

The public Maxima01 profile and `Maxima01/Maxima01` README report an Information Technology graduation in 2025. The portfolio's About introduction uses that self-reported detail.

The public profile photograph is hosted locally as `assets/images/michael-alaiza.jpg`, from <https://avatars.githubusercontent.com/u/101929703?v=4&s=320>. The toolkit's brand marks come from Simple Icons v14 and Devicon; source attribution and included licenses are documented in `assets/icons/ATTRIBUTION.md`.

### Evidence-supported development approach

Suggested editorial summary: "I turn everyday problems into useful software, keep local workflows first, and treat testing and recovery as part of the product."

This is a synthesis, not a verbatim personal quote. The local-first and QA focus are explicit in the profile. Shared engines, clear limits, recoverable state, and documented validation are visible in the featured repositories. Do not claim a specific AI development workflow beyond the profile's stated interest without the user's confirmation.

## Little by Little

Repository: <https://github.com/Maxima01/Little-By-Little>
Public deployed URL recorded in repository metadata: <https://little-by-little-delta.vercel.app>
The deployment URL is the repository's homepage field. The public landing page and `/app` were rendered during the 21 November review.

**Suggested description:** An offline-first writing workspace that keeps manuscripts, characters, world-building notes, and research together.

**Verified stack:** TypeScript, React Native, React, Expo, Electron, AsyncStorage, optional Supabase cloud saves. Builds for web and desktop; the shared project also runs on mobile, with some mobile file actions unavailable.

**Highlights:**

- Rich-text story, chapter, and scene organization.
- Character profiles, linked world-building notes, art references, research, and a project style guide.
- Local proofreading and prose analysis, word-count goals, version recovery.
- Export to PDF, EPUB, Word, Markdown, plain text, and HTML.
- Local autosave, portable workspace backups, automatic desktop backups.
- Optional account-based cloud saves; whole-workspace conflict resolution is explicit rather than automatic manuscript merging.

**Status evidence:** Public source with a working web entry and an empty GitHub Releases list as checked on 21 November 2026. The README documents the desktop build and optional cloud sync. The portfolio uses an in-development label.

Sources:

- <https://github.com/Maxima01/Little-By-Little/blob/main/README.md>
- <https://github.com/Maxima01/Little-By-Little/blob/main/package.json>
- <https://api.github.com/repos/Maxima01/Little-By-Little>
- <https://github.com/Maxima01/Little-By-Little/releases>

### Screenshots downloaded for the portfolio

All four images are existing project screenshots from the user's public repository. No simulated interface images were made. They are stored unmodified under `assets/images/`:

| Local file | Public source |
| --- | --- |
| `assets/images/writing-desk.png` | <https://github.com/Maxima01/Little-By-Little/blob/main/public/website/writing-desk.png> |
| `assets/images/story-library.png` | <https://github.com/Maxima01/Little-By-Little/blob/main/public/website/story-library.png> |
| `assets/images/chapter-context.png` | <https://github.com/Maxima01/Little-By-Little/blob/main/public/website/chapter-context.png> |
| `assets/images/save-history.png` | <https://github.com/Maxima01/Little-By-Little/blob/main/public/website/save-history.png> |

`writing-desk.png` was visually inspected: a genuine 1440×900 app view with a manuscript editor, story navigation, chapter context, and local-save controls. The other three were downloaded successfully but not visually inspected by this research agent.

## SheetShift

Repository: <https://github.com/Maxima01/Sheetshift>
No deployed website or public installer release was found. Repository homepage is empty, Pages is disabled, and the releases list is empty.

**Suggested description:** A local document-to-Excel converter with a native desktop interface and a scriptable command-line tool sharing one Rust conversion engine.

**Verified stack:** Rust, Tauri 2, React 19, TypeScript, Vite, SQLite.

**Highlights:**

- Local conversion with no conversion server or document uploads.
- Batch processing with individual file results and warnings; unique output names prevent overwrites.
- Review and edit worksheet cells and sheet names before export.
- Reconstruct ruled PDF tables using text positions and cell geometry; select page ranges.
- Optional Format Protection preserves an unchanged XLSX package.
- Desktop and CLI share the same engine, preferences, accepted terms, and SQLite history.
- CLI supports machine-readable JSON and meaningful failure codes for scripting.
- Documented regression tests, CLI workflow tests, formatting/lint checks, and known limitations.

**Status evidence:** Public active repository, last push 22 October 2026. Public profile calls it version 0.1.1, but package.json says 0.1.0; omit a version to avoid inconsistency. README calls for native testing, signing, packaging verification, and release work before public distribution. Label "In development" / "Desktop + CLI". Repository description says "Co-developed with glavin"; preserve collaborative attribution if stating authorship.

**Documented next work:** Parser isolation and cancellation, expanded document regression fixtures, optional local OCR, stronger borderless PDF table handling, native distribution/accessibility validation. These are documented priorities, not a claim the user is currently implementing every item.

**Imagery:** No app screenshots in the public tree. Available icon: <https://github.com/Maxima01/Sheetshift/blob/main/app-icon.svg>. `src-tauri/icons/` contains raster app icons. Do not present an invented UI as a screenshot.

**Portfolio capture:** `assets/images/sheetshift.png` was subsequently captured at 1440 × 900 from the unmodified public `main` frontend on 8 November 2026. The app's browser-preview mode uses an empty conversion queue and never runs the native conversion backend. The visible portfolio caption identifies that limitation. No CSS edits, mock conversion results, or user documents were used. The source was obtained from <https://github.com/Maxima01/Sheetshift>; the extended capture record is `.research/sheetshift-provenance.md`.

Sources:

- <https://github.com/Maxima01/Sheetshift/blob/main/README.md>
- <https://github.com/Maxima01/Sheetshift/blob/main/package.json>
- <https://github.com/Maxima01/Sheetshift/blob/main/docs/GAPS.md>
- <https://api.github.com/repos/Maxima01/Sheetshift>
- <https://github.com/Maxima01/Sheetshift/releases>

## CC15 Password Manager

Repository: <https://github.com/Maxima01/CC15_Password_Manager>

**Verified purpose:** A CRUD password manager using Python.
**Verified stack:** Python, Tkinter/ttk, PyMySQL, MySQL.
**Visible functionality:** View/search account records, add/update/delete accounts, password generation. Source imports a custom encryption module; do not make security or encryption-strength claims.

**Status and attribution:** Archived public fork of <https://github.com/GeorgeJoseMontano/CC15_Password_Manager>, last pushed May 2022. User-specific contribution is unverified. If shown, call it an archived collaborative/learning project or archived fork, and credit the original repository. It should not be a primary "built by me" showcase until contribution is clarified.

No README, deployed URL, app screenshot, or release found. Only image is `photos/default.png`, which should not be assumed to be a screenshot.

Sources:

- <https://api.github.com/repos/Maxima01/CC15_Password_Manager>
- <https://github.com/Maxima01/CC15_Password_Manager/blob/main/password_manager.py>

## Recommended initial content selection

Feature Little by Little and SheetShift with both marked as ongoing projects / working software in development. The portfolio itself may be a third current project once implemented. Use the four real Little by Little screenshots for a useful product gallery, not four different project claims. A completed-project filter should be empty or omitted until a completed project is confirmed; archived status alone is not evidence of completion.

## Added on 8 November 2026

### Coach JM Prime

User-supplied live site: <https://coachjmprimefitness.md01.workers.dev/>. It returned HTTP 200 and was captured in a browser at 1440 × 900. The full-page capture is `assets/images/coach-jm-prime.png`; its first viewport is `assets/images/coach-jm-prime-overview.png`. Both were captured from the live site without modifying its page or imagery. The supplied local source is `C:\Users\AlaizaCorp\Documents\ChatGPT\Project_ Portfolio Website for Mike (Gym guy)\mike-fitness`. The authenticated GitHub repository `Maxima01/coach-jm-prime-portfolio` is private, so the portfolio links to the live site only.

The site's README confirms static HTML generation with CSS, vanilla JavaScript, and a Node.js build, no runtime backend. The live address uses Cloudflare's workers.dev domain. The client's own photographs and words, a dated photo comparison, video highlights, static fallbacks, and direct social contact paths are documented in the source README and visible on the public page. Public-launch approval and search indexing are distinct from having a live URL; the portfolio calls this client work and does not claim client results.

### Signal Desk

User-supplied public sign-in: <https://signal-desk-nopklsq.netlify.app/>. It returned HTTP 200. Its public page requires a provisioned account and authenticator; the full research workspace is not publicly available without one.

User-supplied local source: `C:\Users\AlaizaCorp\Documents\ChatGPT\No Name just yet`. The local README and package.json confirm a cross-market research workspace for web, iOS, and Android, built with TypeScript, React Native, Expo, Supabase Auth, PostgreSQL, Edge Functions, and Netlify web hosting. The project remains in development; initial account onboarding and complete live acceptance are pending. The code's explicit local demo mode uses synthetic prices, charts, headlines, and attention scores and never requests live credentials or market services.

For truthful full-concept previews, `EXPO_PUBLIC_DEMO=true` was set in the temporary demo process environment without changing the project's files or reading its ignored `.env` contents. The existing Vite demo served on loopback. `assets/images/signal-desk-overview.png`, `signal-desk-markets.png`, `signal-desk-trends.png`, `signal-desk-rumor.png`, and `signal-desk-watchlist.png` are unmodified 1440 × 900 browser screenshots of five real demo views. No financial figures from them are presented as live data. The local demo server is stopped after capture.


## Osmanthus — local build checked 28 November 2026

Public repository: https://github.com/Maxima01/osmanthus
Public README: https://github.com/Maxima01/osmanthus/blob/main/README.md
Public baseline build status: https://github.com/Maxima01/osmanthus/blob/405a8160fcbe085d37c404130484c595ca565bcf/docs/BUILD_STATUS.md
Local checkout: `../Project_ Osmanthus`. The base commit is `405a816`, dated 13 November. The local working tree has subsequent source and build records. The Windows desktop executable and its render test captures are dated 28 November.

The milestone dates come from the 13 November public commit, existing 19 November desktop render captures of Installation and Applications, the local 27 November build status, and the 28 November executable and source. The local build status records an 88-test run for the earlier installer evidence increment. Its implemented scope includes live Windows event capture, offline replay with raw source links and coverage, account-scoped evidence storage, installed-application snapshots, and automatic installer candidate evidence. The 28 November source and desktop fixture show point-in-time process matching and static executable or script clues in file reports. Installed-service load and recovery, broader Windows compatibility, and distribution packaging remain open. The workspace suite and installed service were not rerun for the portfolio update.

The five portfolio images are 1180 × 820 lossless conversions of the local render test's 28 November PPM files in `tmp/qa`. `behavior.ppm`, `observation-coverage.ppm`, `inspection.ppm`, `installation.ppm`, and `contextual-file.ppm` feed the behavior, timeline, file inspection, installation, and event-detail images respectively. The renderer uses synthetic fixtures, including for the ETW timeline and the file inspection process sample.

Header asset: Three.js 0.180.0 `build/three.module.min.js` and `build/three.core.min.js`, copied from the versioned npm package via jsDelivr into `assets/vendor/three/`, with the upstream MIT license. Vendoring removes the runtime CDN requirement. The custom mark is decorative and is not an atomic-physics simulation.
