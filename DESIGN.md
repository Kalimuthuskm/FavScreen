---
name: FavScreen
description: A shared catalogue of movies, anime and web series, shelved like a video-lending library wall.
colors:
  shelf-navy: "#13233a"
  shelf-navy-deep: "#0c1828"
  plank-navy: "#22364f"
  chalk-text: "#eef1f5"
  chalk-muted: "#a9b6c8"
  daylight-wall: "#e6dcc6"
  daylight-wall-deep: "#d6c9ad"
  daylight-plank: "#c7b48f"
  daylight-text: "#1b2433"
  daylight-muted: "#535b69"
  label-stock: "#ece4cf"
  label-stock-alt: "#e2d8bf"
  daylight-label-stock: "#fbf7ec"
  daylight-label-stock-alt: "#f1eadb"
  label-ink: "#1b2433"
  label-muted: "#565e6c"
  sticker-white: "#fffaf0"
  stamp-indigo: "#3d3a9e"
  movie-red: "#d8342b"
  anime-yellow: "#f2c230"
  web-green: "#247052"
  danger-red: "#b3261e"
  pop-ink-night: "#0a1320"
typography:
  hero:
    fontFamily: "'Big Shoulders Display', 'Archivo', sans-serif"
    fontSize: "clamp(48px, 6.4vw, 96px)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  display:
    fontFamily: "'Big Shoulders Display', 'Archivo', sans-serif"
    fontSize: "clamp(44px, 5vw, 76px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Big Shoulders Display', 'Archivo', sans-serif"
    fontSize: "clamp(34px, 3.2vw, 52px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Big Shoulders Display', 'Archivo', sans-serif"
    fontSize: "28px"
    fontWeight: 900
    lineHeight: 1
  spine:
    fontFamily: "'Big Shoulders Display', sans-serif"
    fontSize: "19px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.01em"
  lede:
    fontFamily: "'Archivo', system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "'Archivo', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.2
  hand:
    fontFamily: "'Kalam', cursive"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
rounded:
  band: "2px"
  tape: "3px"
  card: "4px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "24px"
  2xl: "40px"
  3xl: "48px"
components:
  button-ink:
    backgroundColor: "{colors.label-ink}"
    textColor: "{colors.label-stock}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "10px 16px"
  button-ink-hover:
    backgroundColor: "{colors.movie-red}"
    textColor: "#ffffff"
  button-ink-lg:
    backgroundColor: "{colors.label-ink}"
    textColor: "{colors.label-stock}"
    rounded: "{rounded.card}"
    padding: "14px 22px"
  button-pop:
    backgroundColor: "{colors.anime-yellow}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
  button-pop-movie:
    backgroundColor: "{colors.movie-red}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "13px 24px"
  button-pop-shelf:
    backgroundColor: "{colors.label-stock}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  button-line:
    textColor: "{colors.label-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "10px 16px"
  button-punch-on:
    backgroundColor: "{colors.movie-red}"
    textColor: "#ffffff"
    rounded: "{rounded.card}"
    padding: "10px 16px"
  rental-card:
    backgroundColor: "{colors.label-stock}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.card}"
    padding: "22px 24px 18px"
  spine:
    backgroundColor: "{colors.label-stock}"
    textColor: "{colors.label-ink}"
    typography: "{typography.spine}"
    rounded: "{rounded.tape}"
    height: "178px"
  kind-band:
    backgroundColor: "{colors.movie-red}"
    textColor: "#ffffff"
    rounded: "{rounded.band}"
    padding: "3px 10px 4px"
  year-sticker:
    backgroundColor: "{colors.sticker-white}"
    textColor: "{colors.label-ink}"
    typography: "{typography.hand}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  nav-sign:
    backgroundColor: "{colors.label-stock}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.pill}"
    padding: "7px 8px 7px 20px"
  nav-indicator-home:
    backgroundColor: "{colors.label-ink}"
    textColor: "{colors.label-stock}"
    rounded: "{rounded.pill}"
  nav-indicator-movies:
    backgroundColor: "{colors.movie-red}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  nav-indicator-anime:
    backgroundColor: "{colors.anime-yellow}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.pill}"
  nav-cta:
    textColor: "{colors.label-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  nav-cta-hover:
    backgroundColor: "{colors.label-ink}"
    textColor: "{colors.label-stock}"
  stock-sticker:
    backgroundColor: "{colors.movie-red}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "5px 14px 6px"
  fan-box:
    backgroundColor: "{colors.plank-navy}"
    rounded: "{rounded.card}"
    width: "200px"
  ticker:
    backgroundColor: "{colors.label-stock}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.card}"
  ticker-tab:
    backgroundColor: "{colors.label-ink}"
    textColor: "{colors.label-stock}"
    typography: "{typography.hand}"
  input-label-stock:
    backgroundColor: "{colors.label-stock}"
    textColor: "{colors.label-ink}"
    rounded: "{rounded.card}"
    padding: "11px 14px"
---

# Design System: FavScreen

## Overview

**Creative North Star: "The Video-Lending Library Wall"**

FavScreen is a rental shop seen from the counter, not a streaming grid. The catalogue stands on shelves as upright cassette spines on a painted wall; a visitor pulls one out, it lands on the counter as a tape box beside its rental card, and they punch the card to keep it as a favourite or open the full box. Every surface is either the wall, a shelf edge, or a piece of label stock pinned to it.

The world has two lighting states. At night the wall is a deep shelf navy and the label stock glows warm cream against it; by day the wall turns to a warm beige shop interior and the label stock goes paler. Category colour is the shop's filing system: movies red, anime yellow, web series green, rationed to bands, edges and tabs so you can read the wall from across the room. Type is shop signage (a tall condensed face set heavy) over plain working text, with handwritten notes for anything a clerk would scribble: years, dates, counts, asides.

Home opens on a shopfront: a big signage headline with hand-stuck stock counts on the left and a fan of tape boxes dealt across the counter on the right, then a "new on the shelf" ticker strip, then the counter and the wall. The nav itself is a cream label-stock sign hung across the top in both themes.

Density is shop-floor generous on Home (the whole wall at once) and calmer on inner pages, which reuse the same pieces as box racks, rental cards and member cards.

**Key Characteristics:**
- Wall, shelf edge, label stock: three material layers, nothing else. The nav sign is label stock too.
- Category colour is a filing band, never a fill for whole pages.
- Condensed heavy signage, plain sans for working text, handwriting for clerk notes.
- Physical motion: spines slide up and out, boxes are set down, punches pop.
- Two themes from one token set, switched by `data-theme` on the root.

## Colors

A painted-wall palette: one deep neutral per theme, warm cream label stock, and three saturated category inks used as bands.

### Primary
- **Rental Red** (movie-red): the movies band, and the shop's one action colour. Ink buttons turn red on hover, punched favourites fill red, the caret and the logo chevron are red.

### Secondary
- **Tape Yellow** (anime-yellow): the anime band; also the focus ring, text selection, and the icon on the active theme-toggle button.
- **Shelf Green** (web-green): the web series band and positive status text.

### Tertiary
- **Stamp Indigo** (stamp-indigo): the rubber-stamp ink of the rental card. Only for stamped values (dates, shelf name, member email) in Kalam.

### Neutral
- **Shelf Navy** (shelf-navy, dark theme wall) with **Deep Navy** (shelf-navy-deep) for punched-hole wells and **Plank Navy** (plank-navy) for skeletons, scrollbars and the active toggle.
- **Daylight Wall** (daylight-wall, light theme wall) with its deep and plank steps.
- **Chalk** (chalk-text / chalk-muted) and **Daylight Ink** (daylight-text / daylight-muted): text directly on the wall, per theme.
- **Label Stock** (label-stock, label-stock-alt; daylight versions paler): every card, spine, label and input. Spines alternate the two stocks.
- **Label Ink** (label-ink) and **Label Muted** (label-muted): text on label stock, and the nav sign's text, active toggle, avatar and outlined CTA. Label stock always flips the ink: the ink button on a card is label ink. On the wall the ink button is label stock in the dark theme and label ink in the light theme (`--ink-bg` / `--ink-fg` flip under `[data-theme='light']`).
- **Sticker White** (sticker-white): year stickers only.
- **Danger Red** (danger-red): the delete button only.
- **Pop Ink Night** (pop-ink-night): the border and solid drop of the pop add button in the dark theme (label ink in light).

### Named Rules
**The Filing Band Rule.** Category colour lives only on bands: the shelf edge, the spine head, the nav tab and active nav indicator, the stock stickers, the ticker dots, the plank under a box, the heading underline, the kind label. It is set per region with `data-kind` (`--band` / `--band-ink`) and never washes a page background.

**The Label Stock Flip Rule.** Anything printed on label stock swaps ink and paper roles locally; never put chalk text on cream or label ink on the navy wall.

## Typography

**Display Font:** Big Shoulders Display 700/900 (with Archivo, sans-serif)
**Body Font:** Archivo 400/500/600 (with system-ui, sans-serif)
**Hand Font:** Kalam 400/700 (with cursive)

**Character:** Tall, heavy shop signage over a sober grotesque, with a clerk's handwriting for the human notes. All three are self-hosted through @fontsource.

### Hierarchy
- **Hero** (900, clamp(48px, 6.4vw, 96px), 0.9, -0.02em, max 12ch): the Home shopfront headline only.
- **Display** (900, clamp(44px, 5vw, 76px), 0.95): title on the detail rental card and category page heads.
- **Headline** (900, clamp(34px, 3.2vw, 52px), 0.95): title on the counter's rental card; section titles at 44px.
- **Title** (900, 28px, 1): shelf-edge names, panel headings; genre shelf titles and favourites group labels at 30px.
- **Spine** (900, 19px, vertical): spine titles, set vertical-rl and rotated to read bottom to top; box labels at 18px; ticker titles at 19px set horizontally.
- **Lede** (400, 18px, 1.55, max 46ch, muted): the shopfront's one paragraph; 16px on phones.
- **Body** (400, 15px, 1.6, max 62ch): descriptions and rental-card copy; page base is 16px/1.5.
- **Label** (600, 13 to 14px): buttons (16px in the large size), form labels, nav links (600, 15px), stamp-row terms.
- **Hand** (Kalam 700, 16 to 22px): year stickers, stock stickers (with Big Shoulders 900 22px numerals), the ticker tab, stamped values, member email; Kalam 400 for genre lines, counts beside headings and empty-state notes.

### Named Rules
**The Lowercase Signage Rule.** Nav links, shelf names, category heads and button labels are lowercase ("movies", "open the box", "whole shelf"). Titles of works keep their own casing.

**The Clerk's Hand Rule.** Kalam marks what a person would write by hand: years, dates, counts, asides. Never use it for headings, buttons or body copy.

## Layout

Home opens with the shopfront: a two-column grid (1.05fr / 1fr, 48px gap, 1500px frame, 56px 40px 40px padding) with copy on the left and the tape fan (440px tall) on the right. Under it runs the ticker strip (1420px max). Then comes the shop, also two columns: the counter (minmax(460px, 42%)) on the left, sticky at 96px from the top, and the shelf wall on the right, inside a 1500px frame with 40px gutters and a 48px gap. The counter holds the tape box (190px) beside the rental card. The wall stacks one shelf per category: a row of spines (3px apart, horizontally scrollable, faded out at the right edge with a 48px mask) standing on a full-width shelf edge.

Inner pages sit in a 1240px column with 36px top and 40px side padding. Category pages group titles into genre shelves (44px apart, biggest genre first, "other" last), each a genre title over its own box rack. Category, search and favourites pages use a box rack: an auto-fill grid of 150px minimum tape boxes, 28px row gap (40px on category racks) and 20px column gap. The detail page is a 300px sticky tape box beside a large rental card.

Spacing runs on a loose 2px rhythm with recurring steps of 6, 10, 14, 20, 24, 40 and 48px.

Breakpoints: at 1100px the shopfront and the shop collapse to one column (the fan drops to 360px tall with 160px boxes) and the counter stops sticking; at 860px the nav pill wraps its links to a second row, the search field becomes an icon, page gutters drop to 16px and the detail page stacks; at 560px the tape box shrinks to 104px, spines to 160px, box racks go to two columns, and the fan tightens to 112px boxes on a 38px step.

## Elevation & Depth

Depth is physical and lit from above: objects on the wall cast soft, downward, negative-spread shadows, and label stock carries a faint inset highlight along its top edge. Nothing glows and nothing floats without a reason.

### Shadow Vocabulary
- **Pinned card** (`0 1px 0 rgba(255,255,255,.4) inset, 0 10px 24px -8px rgba(0,0,0,.45)`): rental cards, panels, member cards.
- **Tape box** (`0 14px 24px -10px rgba(0,0,0,.6)`): cassette boxes on the counter and detail page; box covers use `0 12px 20px -10px`.
- **Spine** (`inset -7px 0 9px -4px rgba(0,0,0,.25), inset 2px 0 0 rgba(255,255,255,.55), 0 1px 2px rgba(0,0,0,.4)`): the rounded spine of a cassette case; a pulled spine adds `0 22px 22px -10px rgba(0,0,0,.6)`.
- **Shelf edge** (`0 1px 0 rgba(255,255,255,.25) inset, 0 12px 16px -8px rgba(0,0,0,.55)`): the shelf lip and box planks.
- **Nav sign** (`inset 0 1px 0 rgba(255,255,255,.6), inset 0 -3px 0 rgba(27,36,51,.08), 0 14px 28px -16px rgba(0,0,0,.7)`): a label-stock sign with a lit top edge and a thicker bottom edge; the drop deepens to `0 18px 32px -14px rgba(0,0,0,.8)` once scrolled.
- **Fanned tape** (`0 24px 32px -16px rgba(0,0,0,.7)`, lifting to `0 34px 40px -18px rgba(0,0,0,.8)` on hover): the shopfront fan.

### Named Rules
**The Lit-From-Above Rule.** Every shadow falls down with a negative spread. No coloured glows, and no hard offset shadows except the one user-pinned exception below.

**The Pop Exception Rule.** The pop add button alone carries a solid offset drop (`4px 4px 0` ink; 5px large, 3px small). The user asked for it, and it is only for "add" actions. It is not a depth style for any other surface.

## Shapes

Near-square, manufactured corners: 2px for printed bands and labels, 3px for tape boxes and spines (spines round only their top corners), 4px for cards, buttons and inputs. Full pills are reserved for the nav chrome (nav sign, link track and indicator, search, CTA, theme toggle), stickers (year and stock) and the pop add button; circles for the avatar, toggle buttons, spine year stickers and punch holes. Small tilts give the handmade feel: the counter tape box sits at -2deg, year stickers at -4deg (-10deg on spines), stamped values at -1.5deg. Stock stickers tilt -2deg and 1.5deg. Dashed rules (1.5px) mark tear lines on rental cards, unpunched favourite holes and the resting nav search; a 2px dashed rule fills the rest of each genre title line.

## Components

### Buttons
Tactile and plain: a printed label you press.
- **Shape:** 4px corners, 1.5px border, 10px 16px padding, Archivo 600 14px, icon gap 8px.
- **Ink:** label ink on label stock (or label stock on the wall); hover fills rental red with white text.
- **Line:** transparent with a currentColor border; hover fills with the local ink.
- **Punch (favourite):** dashed currentColor border that goes solid on hover; when on, fills rental red and the heart pops (scale 1.35 over .35s).
- **Danger:** danger red outline pushed to the end of the row; hover fills red.
- **Text:** underlined Archivo 600, used for "read more" toggles.
- **Large:** 14px 22px padding, 16px text; the shopfront's "browse the wall" ink button.
- **Pop add (user-pinned, add actions only):** a chunky sticker pill with a 2.5px ink border (2px small), Big Shoulders 900 18px label (22px large, 16px small) with +0.02em tracking, band fill with band ink (tape yellow when no band is set), and a solid ink offset drop. It springs in on load (scale .4 to 1.12 to 1 with a small rotate wobble). On hover it lifts (-2px, -3px, -2deg), the drop grows by 3 to 4px, the + icon spins 90deg, and a band-coloured ring expands and fades. On press it sinks into its drop (translate by the drop, shadow to zero, .08s). On a shelf edge it turns label stock. Used for the shelf "add movie / anime / web series" buttons (small), the category-page add button, and the shopfront add button (large, rental red).
- **Press:** every button drops 1px on active.

### Chips
- **Stock sticker:** a band-coloured pill with band ink, Kalam 700 18px label and a Big Shoulders 900 22px numeral, tilted -2deg (1.5deg for the second); straightens and lifts 3px on hover.
- **Kind band:** category band colour with band ink, Big Shoulders 700 15px, 2px corners.
- **Year sticker:** sticker white pill, Kalam 700 17px, hairline ink border, tilted -4deg with a small drop shadow; a 13px small variant sits in box labels.

### Cards / Containers
- **Rental card:** label stock, 4px corners, pinned-card shadow, 22px 24px 18px padding (30px 32px 24px on detail). Year sticker in the top right corner, headline title, Kalam genre line, clamped description, action row, then a stamps list: dashed rules between rows, Archivo 13px terms on the left, stamp-indigo Kalam values on the right.
- **Member card:** label stock with a three-colour band strip (red, yellow, green thirds, 8px tall) across its top; used for the profile header and the auth forms.
- **Panel:** label stock form container, 24px padding.

### Inputs / Fields
- **Style:** on the wall, label-stock fields with a transparent 1.5px border, 4px corners, 11px 14px padding; inside panels, white fields with a 1.5px rgba(27,36,51,.25) border.
- **Focus:** the border turns tape yellow on the wall and label ink inside panels; the global focus-visible ring is 2px tape yellow offset 3px. Caret is rental red.
- **Labels:** Archivo 600 13px, muted, stacked above the field.

### Navigation
A label-stock shop sign in a floating pill (pill shape user-pinned): sticky, 1500px max (1320px once scrolled), cream label stock with label-ink text in both themes, the nav-sign shadow, and a sign-in drop from -16px on load. Three-column grid of wordmark (Big Shoulders 900 27px), links and tools. Links sit in a tinted inner track (rgba(27,36,51,.06)) and are lowercase Archivo 600 15px in label muted, turning label ink on hover. A sliding indicator fills the active link with that section's band colour (label ink for home), moving with a slight overshoot; active text is white, label ink on anime yellow, and label stock on home. Each category link carries a 4px band tab that grows from 14px to 18px on hover. On the right: a dashed-outline pill search that widens from 120px to 180px and goes solid label ink on focus; a "log in" text link; a 1.5px label-ink outlined pill CTA with a rental-red ↗ that inverts to label ink on hover while the arrow nudges up and right; a moon/sun toggle whose active button is a label-ink circle with a tape-yellow icon, tilted -20deg; and a label-ink avatar circle. Below 860px the links wrap to a second row and the search becomes an icon button.

### Shopfront Fan (signature)
Up to five poster tape boxes (200px wide, 9:16, 4px corners, band-coloured case edge) fanned from a shared low pivot: each sits 66px and 8deg further along by its index from centre. They are dealt in from 80px below in a 90ms stagger. Hovering the fan spreads it (92px, 10deg); the hovered box lifts 34px and scales to 1.04. Clicking a box puts that title on the counter.

### Ticker (signature)
A label-stock strip (4px corners, soft drop) headed by a label-ink tab with "new on the shelf" in Kalam 700 16px. The track is masked at both edges and scrolls Big Shoulders 700 19px titles, each led by an 8px band-colour dot, in a 48s linear loop. It pauses on hover and focus, and stops under reduced motion.

### Cassette Spine (signature)
Label stock, 178px tall, 3px top corners, alternating stocks. A 40px category band caps the head; a circular year sticker sits on the band; the title runs vertically in Big Shoulders 900 19px; a 12px dashed punch hole sits at the foot and becomes a dark inset well when favourited. Hover lifts 8px with a -1.5deg lean; the pulled spine stands 28px proud with a deeper shadow. Spines shelve in with a staggered 36px rise.

### Tape Box (signature)
A 9:16 cover (poster, or a seeded radial gradient with the title in Big Shoulders 900 when there is no poster) with a 9px band-coloured case edge down its left side. On Home it sits at -2deg and straightens and lifts on hover; it arrives with a set-down drop from -40px at -6deg. In box racks the cover stands on a band-coloured plank with a label-stock label tucked over its foot and a round punch button in its top right corner.

### Shelf Edge (signature)
The shelf lip under each row of spines: the category band with band ink, 3px corners, shelf-edge shadow, heading with a Kalam count, an optional Kalam aside, a small label-stock pop add button, and an underlined "whole shelf" link. Inner pages echo it as a 6px band underline beneath the page head (5px under favourites group labels). Genre shelves inside a category use a lighter divider: a 30px genre title with a Kalam count and a dashed 2px rule running to the line's end.

## Do's and Don'ts

### Do:
- **Do** set category colour by `data-kind` on the region and read it through `--band` / `--band-ink`.
- **Do** put every content surface on label stock and flip the ink locally.
- **Do** write UI labels in lowercase and keep Kalam for years, dates, counts and asides.
- **Do** cast shadows downward with negative spread, as if lit from the ceiling.
- **Do** use the one stroke icon set (24px grid, 1.8 stroke, round caps) for icons in buttons and nav.
- **Do** keep both themes working from the same tokens; anything new must read on shelf navy and on daylight wall.
- **Do** move physical objects with the shop easing (cubic-bezier(.2, .8, .2, 1)); keep the overshoot (cubic-bezier(.3, 1.3, .5, 1)) for the nav indicator and the spring (cubic-bezier(.3, 1.6, .5, 1)) for the pop add button.
- **Do** honour reduced motion: all animation and transitions switch off under `prefers-reduced-motion`.

### Don't:
- **Don't** build a streaming poster grid or a full-bleed hero banner; posters appear as tape boxes (on the counter, in the fan, in racks) and titles live on shelves.
- **Don't** fill page backgrounds or large areas with a category colour; it is a band.
- **Don't** round cards, buttons or inputs past 4px; pills belong to the nav chrome and stickers.
- **Don't** use hard offset shadows or coloured glows. The pop add button is the only exception, and only for add actions.
- **Don't** use Kalam for headings, buttons or running text.
