---
name: Inventario del taller
description: Taller · Control de materiales. The workshop's inventory, laid out as a small-parts cabinet.
colors:
  steel: "#2f4a63"
  steel-deep: "#243a4f"
  steel-line: "#47627b"
  cabinet: "#3b566f"
  ground: "#e7ebee"
  drawer: "#c9d3db"
  drawer-hover: "#d5dde4"
  drawer-edge: "#aab6c0"
  frame: "#8c99a4"
  label: "#ffffff"
  control-edge: "#b4c0ca"
  ink: "#1a232b"
  ink-2: "#4e5b66"
  ink-3: "#6b7884"
  rule: "#d3dae0"
  pull: "#d2452f"
  pull-deep: "#b33622"
  pull-ink: "#b2321f"
  low: "#9a5b00"
  low-bg: "#fbefd9"
  out: "#b3261e"
  out-bg: "#fbe5e2"
  out-ink: "#7d1b15"
  ok: "#2f6b45"
  group-equipamiento: "#4a78a8"
  group-electronicos: "#3c8a57"
  group-consumibles: "#b98216"
  group-repuestos: "#7a5ca3"
typography:
  stock:
    fontFamily: "Barlow Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tnum"
  code-lg:
    fontFamily: "Barlow Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "0.04em"
  code:
    fontFamily: "Barlow Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.06em"
  quantity:
    fontFamily: "Barlow Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tnum"
  headline:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
  section:
    fontFamily: "Barlow Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0.06em"
  tag:
    fontFamily: "Barlow Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  card: "2px"
  face: "3px"
  control: "4px"
  frame: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.pull}"
    textColor: "{colors.label}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.pull-deep}"
  button-secondary:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "46px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "46px"
  button-danger:
    backgroundColor: "{colors.out}"
    textColor: "{colors.label}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "46px"
  chip:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "40px"
  chip-active:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.label}"
  chip-restock-active:
    backgroundColor: "{colors.low-bg}"
    textColor: "{colors.low}"
  input:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "46px"
  search-input:
    backgroundColor: "{colors.steel-deep}"
    textColor: "{colors.label}"
    rounded: "{rounded.control}"
    padding: "0 14px 0 44px"
    height: "46px"
  drawer-face:
    backgroundColor: "{colors.drawer}"
    rounded: "{rounded.face}"
    padding: "9px 9px 7px"
  label-card:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "10px 12px"
  cabinet:
    backgroundColor: "{colors.cabinet}"
    rounded: "{rounded.frame}"
    padding: "12px"
  sheet-header:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.label}"
    padding: "8px 12px 8px 20px"
    height: "60px"
  step-button:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    size: "64px"
  tag-low:
    backgroundColor: "{colors.low-bg}"
    textColor: "{colors.low}"
    typography: "{typography.tag}"
    rounded: "{rounded.face}"
    padding: "2px 6px"
  tag-out:
    backgroundColor: "{colors.out-bg}"
    textColor: "{colors.out}"
    typography: "{typography.tag}"
    rounded: "{rounded.face}"
    padding: "2px 6px"
---

# Design System: Inventario del taller

## Overview

**Creative North Star: "Gabetero de piezas"**

The inventory is a small-parts cabinet. Every item is a drawer: a pale steel face holding a white label card in a grey metal frame, with a pull underneath. The drawer code, which is the item's location, is the first thing printed on the label, in red condensed capitals, because the question the owner brings is "where is it". The cabinet sits inside a powder-coated steel-blue shell (top bar, sheet headers) over a cool steel-grey floor.

The world is industrial and plain on purpose: squared corners, one-pixel rules, a single red accent borrowed from a drawer pull, and condensed capitals for anything that is a code or a count. Depth comes from the physical stack of cabinet, drawer face and label card, built with tone and borders rather than shadows. Opening a drawer slides a panel out from the right like a pulled drawer; on a phone it rises to fill the screen.

It refuses the category default: a grey admin table with a blue button and a sidebar.

**Key Characteristics:**
- Drawer grid inside a dark steel cabinet frame, 2 columns on phone, auto-filled at 232px minimum on wider screens.
- Location code in red Barlow Condensed caps leads every label.
- One accent, the red pull, for the primary action, focus and the selected drawer.
- Flat tonal layering: cabinet, drawer face, label card; no card shadows.
- Barlow for everything, Barlow Condensed for codes, quantities and section labels.

## Colors

A cool steel palette of blues and greys with one warm red pull and two stock-state colors.

### Primary
- **Drawer-Pull Red** (#d2452f): the primary button ("Añadir artículo", "Guardar"), the focus outline, the hovered or selected drawer pull, the selected label-card frame, `accent-color`. Deepens to #b33622 on hover. As text (drawer codes) it uses the darker **Pull Ink** (#b2321f) for contrast on white.

### Secondary
- **Powder-Coat Steel** (#2f4a63): the top bar, sheet headers, the pressed group chip, border on hover for chips, steps and secondary buttons, the input focus border.
- **Steel Deep** (#243a4f): the search field's resting fill and the shell's bottom rule; **Steel Line** (#47627b) borders the search field.
- **Cabinet** (#3b566f): the frame the drawer grid sits in.

### Neutral
- **Steel Ground** (#e7ebee): page and sheet background.
- **Drawer Face** (#c9d3db): drawer fronts, drawn as a light gradient from #d3dce3 down to this value; **Drawer Hover** (#d5dde4) on hover. Faces and step buttons are edged in **Drawer Edge** (#aab6c0).
- **Frame Grey** (#8c99a4): the 3px frame around every label card, the resting pull, the empty-state icon, input hover border.
- **Label White** (#ffffff): label cards, controls, data lists, sheet footer.
- **Control Edge** (#b4c0ca): resting border of inputs and secondary buttons.
- **Ink** (#1a232b), **Ink 2** (#4e5b66) for secondary text, field labels and section labels, **Ink 3** (#6b7884) for hints, units and counts.
- **Rule** (#d3dae0): one-pixel dividers in lists, legends and the sheet footer.

### States
- **Low Amber** (#9a5b00 on #fbefd9): "Reponer" tag, low quantities, the restock chip.
- **Out Red** (#b3261e on #fbe5e2): "Agotado" tag, zero quantities, invalid inputs, the danger button. Error banners set text in **Out Ink** (#7d1b15) with a #e4b3ad border.
- **Saved Green** (#2f6b45): the "Guardado" confirmation only.

### Group Inks
Equipamiento #4a78a8, Electrónicos #3c8a57, Consumibles #b98216, Repuestos y Recuperación #7a5ca3. Each appears only as a 10px square swatch (2px radius) beside the group or category name.

### Named Rules
**The One Pull Rule.** Red belongs to the drawer pull: the primary action, focus, the selected drawer and the location code. Nothing else is red except the out-of-stock state, which uses its own darker Out Red.

**The Swatch-Only Rule.** Group inks never fill a surface, tint text or color a border; they are 10px swatches and nothing more.

## Typography

**Body Font:** Barlow (400, 500, 600), self-hosted, falling back to Segoe UI and system-ui. A plain grotesque with an engineering-drawing feel.
**Code Font:** Barlow Condensed (600), self-hosted, falling back to Barlow and Arial Narrow. Used in capitals for codes and labels, with tabular figures for counts.

### Hierarchy
- **Stock** (Barlow Condensed 600, 3rem, line-height 1, tabular figures): the quantity read-out between the minus and plus steps.
- **Code Large** (Barlow Condensed 600, 2rem, 1.05, 0.04em, uppercase, Pull Ink): the location on the detail label.
- **Code** (Barlow Condensed 600, 1.1875rem, 1.15, 0.06em, uppercase, Pull Ink): the location on every drawer label; 1.0625rem on phone. Missing locations print "Sin ubicación" in Ink 3.
- **Quantity** (Barlow Condensed 600, 1.5rem, 1, tabular figures): drawer quantity, with the unit in Barlow 400 0.75rem Ink 3.
- **Headline** (Barlow 600, 1.5rem, 1.2): item name in the detail panel.
- **Title** (Barlow 600, 1.375rem, 1.15, -0.01em): app name in the top bar; sheet titles and empty-state headings use 1.25rem.
- **Body** (Barlow 400, 1rem, 1.45): everything else; drawer names are 600 at 1rem, 1.25, clamped to two lines (three on phone).
- **Label** (Barlow 500, 0.875rem): field labels, data-row terms, sort and counts; hints at 0.8125rem Ink 3.
- **Section** (Barlow Condensed 600, 0.875rem to 0.9375rem, 0.06em, uppercase, Ink 2): fieldset legends and detail section headings ("Notas"), each naming the content directly below it.
- **Tag** (Barlow Condensed 600, 0.75rem, 1.2, 0.05em, uppercase): "Reponer" and "Agotado".

**The Condensed Caps Rule.** Barlow Condensed is for things printed on a label: codes, counts, tags and section labels. Names, sentences and buttons stay in Barlow.

## Layout

Content is capped at 1440px and centered, with 32px side padding on desktop, 20px under 1024px and full-bleed on phones under 720px (the cabinet loses its side borders and radius; text blocks keep 16px insets).

The top bar is a sticky three-column grid (brand, search up to 560px, add button). Under 1024px the subtitle hides; under 720px the bar stacks to brand then search, and "Añadir artículo" becomes a floating button bottom-right (56px tall, 16px from the edges plus safe area).

The drawer grid auto-fills columns at a 232px minimum with 10px gaps inside 12px of cabinet padding; on phones it is two columns with 8px gaps and 8px padding, and one column under 360px. Label cards hold a minimum height of 124px (120px on phone) so the grid reads as uniform drawers.

The detail sheet is a 480px right-side panel; the form sheet is a centered 780 by 860px panel inset 24px from the viewport. Both become full-screen on phones. Forms use a two-column grid (14px row gap, 16px column gap), single column on phones.

Spacing rhythm runs on 4px steps, mostly 8, 12, 16, 20, 24 and 32px. Breakpoints: 1023px, 719px, 359px.

## Elevation & Depth

Flat with tonal layering. Depth is the physical stack: steel ground, dark cabinet frame, drawer face with a faint top-lit gradient (#d3dce3 to #c9d3db), white label card in a 3px grey frame. Drawers sink 2px when pressed.

**Shadow Vocabulary:**
- **Floating add** (`0 6px 18px rgba(26, 35, 43, 0.3)`): only on the phone's floating "Añadir artículo" button, which sits over scrolling content.
- **Focus halo** (`0 0 0 3px rgba(47, 74, 99, 0.2)`): form fields on focus, together with a Steel border.
- **Sheet backdrop** (`rgba(22, 32, 42, 0.5)`): behind open sheets.

**The Stacked Steel Rule.** Drawers, label cards, chips and panels never cast shadows; separation comes from tone and one-pixel borders.

## Shapes

Squared and machined. Controls, inputs, chips, banners and data lists use 4px corners; drawer faces and tags 3px; label cards and group swatches 2px; the cabinet frame and the form sheet 6px. The side sheet, the phone cabinet and phone sheets are square.

Borders are one pixel everywhere except the label-card frame, which is 3px Frame Grey (2px on phone) and turns Drawer-Pull Red on the selected drawer. The pull is a 56 by 7px bar with 4px ends, centered under each label.

Icons are 24px-grid line icons drawn in SVG at a 1.9 stroke with round caps and joins, in currentColor.

## Components

### Drawer (signature)
The unit of the whole interface. A full-width button: drawer face (Drawer Face gradient, 1px Drawer Edge border, 3px corners, 9px 9px 7px padding) containing a label card (white, 3px Frame Grey frame, 2px corners, 10px 12px padding) and the pull below. The label stacks code, name (two lines max), reference line in Ink 2 at 0.8125rem, and a foot with quantity, an optional stock tag and the category with its group swatch (hidden on phone). Hover lightens the face to Drawer Hover and turns the pull red, widened 15%. Pressed sinks 2px. Selected keeps a red frame and red pull. Loading shows eight drawers with pulsing empty label cards.

### Cabinet
The dark steel frame (Cabinet fill, 1px Steel Deep border, 6px corners, 12px padding) that holds the drawer grid.

### Buttons
Solid and squared, 46px tall, 0 18px padding, 4px corners, Barlow 600 1rem, optional 18 to 20px leading icon with an 8px gap. Pressed moves down 1px; disabled is 60% opacity.
- **Primary:** Drawer-Pull Red with white text; hover #b33622.
- **Secondary:** white, 1px Control Edge border, Ink text; hover border Steel.
- **Quiet:** transparent, Ink 2; hover fill #dde3e8 and Ink.
- **Danger:** Out Red with white text, hover #941f18; used only to confirm a delete. The first "Borrar" is a quiet button in Out Red text with an Out tint on hover.
- **Icon button:** 44px square, transparent, used in steel headers with a 12% white hover.

### Step buttons
64px square white buttons with a Drawer Edge border flank the Stock read-out. Hover border Steel; pressed scales to 0.96 on Drawer Hover; disabled 40% opacity.

### Chips
Group filters, 40px tall, 0 14px padding, white with a 1px #b9c3cb border, Barlow 500 0.9375rem, a group swatch and a condensed tabular count in Ink 3. Hover border Steel. Pressed (`aria-pressed`) fills Steel with white text. The "Reponer" chip carries an amber alert icon and, when on, Low Amber on its tint with an amber border.

### Inputs
46px tall, white, 1px Control Edge border, 4px corners, 0 12px padding, 1rem. Hover border Frame Grey; focus border Steel with the focus halo; invalid (after interaction) border Out Red. Labels sit above at Label size, hints below in Ink 3. Fieldsets are titled by a Section legend over a 1px Rule.

### Search
Lives in the steel top bar: Steel Deep fill, Steel Line border, white text, light placeholder, icon at 14px from the left. On focus it turns white with Ink text, as if the label were pulled into the light.

### Sheets
Native `<dialog>` panels on the Steel Ground. Header is a 60px Steel band with white title or the group swatch and name, and a close icon button; footer is white with a top Rule and right-aligned actions (full-width buttons on phone). Side sheets slide in 48px from the right over 240ms; form sheets lift 16px over 200ms; on phone both rise 32px over 240ms. All use `cubic-bezier(0.22, 1, 0.36, 1)`.

### Detail label and data list
The detail opens with a large label (white, 3px Frame Grey frame, 16px 18px 18px padding) carrying Code Large, Headline and the spec line. Below it, the stock panel, then data lists: white, 1px Rule border, 4px corners, rows split 40/60 with Label terms and 500-weight values, separated by #e8ecef rules; empty values print an Ink 3 dash.

### Tags
"Reponer" in Low Amber on its tint, "Agotado" in Out Red on its tint: Tag type, 2px 6px padding, 3px corners.

### Banners and empty state
Error banners and form errors use Out tint, a #e4b3ad border and Out Ink text. The empty state is a large blank label card (white, 3px Frame Grey frame) with a 40px drawer icon in Frame Grey, a title, one sentence and one action.

## Do's and Don'ts

### Do:
- **Do** lead every item with its location code in Barlow Condensed 600 uppercase, Pull Ink (#b2321f), before the name.
- **Do** build depth from the cabinet stack: Cabinet (#3b566f) frame, Drawer Face (#c9d3db) front, white label card inside a 3px Frame Grey (#8c99a4) frame.
- **Do** keep Drawer-Pull Red (#d2452f) for the primary action, focus outline, selected drawer and the drawer pull.
- **Do** use Barlow Condensed with tabular figures for every quantity and count.
- **Do** keep corners between 2px and 6px and borders at 1px, except the 3px label frame.
- **Do** keep touch targets at least 44px (buttons 46px, steps 64px, chips 40px with spacing).
- **Do** show stock state as text color plus a word tag ("Reponer", "Agotado"), never color alone.

### Don't:
- **Don't** add shadows to drawers, label cards, chips, lists or sheets; the only cast shadow is the phone's floating add button (0 6px 18px rgba(26, 35, 43, 0.3)).
- **Don't** introduce a second accent color or use red for decoration.
- **Don't** fill surfaces or tint text with the group inks; they stay 10px swatches.
- **Don't** set names, sentences or buttons in condensed caps.
- **Don't** fall back to a grey admin table with a blue button and a sidebar.
- **Don't** show invented photographs of parts; the product has none yet.
