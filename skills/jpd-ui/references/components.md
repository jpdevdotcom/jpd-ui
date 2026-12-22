# Components

Class names below assume DaisyUI 5 on Tailwind 4 with `assets/jpd-ui.css` loaded. The same recipes work in plain CSS with the tokens.

## Section

A header line and one panel.

```html
<section id="experience" aria-labelledby="experience-title">
  <div class="head mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
    <div class="flex items-center gap-1.5">
      <h2 id="experience-title" class="section-title">Experience</h2>
      <button class="anchor btn btn-ghost btn-xs btn-square" aria-label="Copy link to Experience">…link icon…</button>
    </div>
    <p class="text-faint text-sm">Since 2023</p>
  </div>
  <div class="surface">
    <div class="row">…</div>
    <div class="row">…</div>
  </div>
</section>
```

- **Meta note:** a short fact about the section ("10 projects", "Since 2023", "Email is fastest"), never a slogan.
- **Copy-link icon:** hidden until the header is hovered (on precise pointers), and always visible on touch.
- **Header controls:** filters and similar controls go in the header's right side, never inside the panel's first row.

## Panel and rows

- **Panel:** `.surface` (hairline edge, 0.875rem radius, `overflow: hidden`).
- **Rows:** `.row` with a hairline `border-top` from the second row on.
- **Clickable row:** gets hover at ink 3% and pressed at ink 6%. When the whole row links somewhere, put a stretched `::after` on the title link and move the focus ring onto the row (`outline-offset: -2px`).
- **Featured row:** at most one per page, such as "Browse everything on my app hub". It gets the accent wash (accent 6%) instead of a border.
- **"Show more":** hidden items expand in place with a `grid-template-rows: 0fr → 1fr` transition, behind a small ghost button with a chevron that rotates. Use `hidden="until-found"` so browser find-in-page still reaches them.

## Logos and icons

- **Size and shape:** company and project marks are 40px (30px on phones) with a 0.5–0.625rem radius and a 1px hairline ring.
- **Transparent logos:** sit on a white tile, in both themes.
- **Missing logo:** show the initials in a tinted square. Never invent a logo.
- **UI icons:** 24px-grid stroke icons at 14–16px, `stroke-width: 2`, round caps, drawn inline. No icon font.

## Buttons

DaisyUI `.btn` with:

- **Labels:** weight 600, tracking -0.005em.
- **Press:** `scale: 0.97` on `:active`, with a 100ms transition. Press feedback lands on pointer-down.
- **Primary:** `btn-primary`, one per area. It's the main action, such as "Book a call".
- **Secondary:** `btn-outline border-base-300 bg-base-100`. It reads as a white button with a hairline edge, not a gray block.
- **Icon-only:** `btn-ghost btn-square btn-sm`, always with an `aria-label` and a `title`.
- **Group layout:** in a sidebar, put the primary action full width with two secondary actions side by side under it, all `btn-sm`.
- **Copy buttons:** the label swaps in place ("Copy email" → "Copied", with a check), the button turns soft green for 2s, then it returns. Keep both labels in one grid cell so the width doesn't jump.

## Tags

Quiet tech tags, not colored pills:

```css
.badge.tag {
  height: 1.45rem; padding-inline: 0.5rem; border-radius: 0.375rem;
  font-size: 0.74rem; font-weight: 500;
  background: var(--color-base-200);
  border-color: var(--color-base-300);
  color: color-mix(in oklab, var(--color-base-content) 78%, var(--color-base-100));
}
```

- **Count badge:** a tag can carry a small faint count ("TypeScript 14").
- **Clickable tags:** a tag that does something, such as showing where a skill was used, is a `<button>`, with a hover lift to full ink.
- **Long lists:** show four or five tags, then a "Show more" button.
- **Highlighted tag:** at most one per list, in the accent, for something that really stands out ("Cum Laude").

## Status

A DaisyUI `status status-success` dot next to plain text: "Open to new roles and projects". Green is only for this kind of state.

## Sidebar navigation

- **Items:** a vertical `menu` of section links, each with a 15px icon and an optional faint count on the right.
- **Highlight:** one absolutely positioned highlight (ink 6%, 0.5rem radius) glides to the active item with `transform` over 380ms on the house easing. It lands without sliding on first load. When the section changes mid-glide, it retargets from wherever it is.
- **Active item:** full ink, weight 550, with its icon in the accent.
- **Pressing:** a pressed item darkens to ink 10%. Never use DaisyUI's dark neutral fill.

## Segmented filter

- **Track:** ink at 5%, with options inside it.
- **Highlight:** a white pill (`--surface`, hairline ring, `0 1px 2px` shadow) slides between options, 320ms on the house easing.
- **Options:** each one is a `button` with `aria-pressed` and a faint count ("Web 7"). The count turns accent when its option is selected.
- **List changes:** new rows fade up with a 40ms stagger, and old rows leave at once.

## Search (command palette)

- **Opening it:** a field-shaped button in the sidebar ("Search ⌘K", where ⌘ becomes Ctrl off Apple devices) opens a native `<dialog>`. It also opens with ⌘K or `/` anywhere.
- **Results:** grouped (Sections, Projects, Roles, Skills, Certifications, Actions). Before typing, show only sections, projects and actions.
- **Matching:** every typed word must match, and label matches rank first.
- **Keys:** arrow keys move, Enter runs, and the active row shows its action ("Jump to ↵").
- **Jumping:** a jump scrolls to the item, expands it if it's hidden, and pulses a soft accent ring around it for about 2s, so the eye lands in the right place.

## Dialogs

- **Element:** a native `<dialog>` with `showModal()`, so focus, Escape and the backdrop all work.
- **Box:** a `--surface` box with a 0.875rem radius and no DaisyUI pop-in.
- **Motion:** it grows out of the element that opened it and shrinks back into it (see motion.md). On phones, large dialogs become bottom sheets (`modal-bottom`) with top corners rounded.
- **Header:** title, one line of muted context, then actions on the right, with a ghost square close button last.
- **Closing:** focus returns to the opener.
- **Third-party content:** an embed such as a booking page loads only the first time the dialog opens. Size the box to the embed's natural width so it fills the box edge to edge, and pass the theme colors to the embed if it accepts them.

## Toast

- **Shape:** one at a time, bottom center, a pill: `--surface`, hairline ring and `0 12px 32px -10px rgb(0 0 0 / .3)`.
- **Content:** a small round mark (check or cross), a short title ("Link copied") and a faint detail ("example.com/#projects").
- **Repeats:** a new toast replaces the current one in place with a small 1.04 pulse. Toasts never stack side by side.
- **Placement:** it enters 0.75rem from below over 320ms and leaves in 200ms. On phones it sits above the bottom browser bar.
- **Announcing:** use `role="status"` and `aria-live="polite"`.

## Top bar (phones)

- **Material:** sticky, `background: color-mix(in oklab, var(--page) 78%, transparent)` with `backdrop-filter: blur(20px) saturate(180%)`. It becomes a solid page color under `prefers-reduced-transparency`.
- **Contents:** search and the theme switch. The name fades in only after the profile has scrolled away.
- **Section chips:** a horizontally scrolling strip of 2rem-tall pill chips, with a hidden scrollbar. The active chip is ink-filled and is scrolled into view.

## Back to top

A 44px round button, bottom right, that appears after the first screen. A thin accent ring around it fills with reading progress. Skip it in print.

## Photo

- **Shape:** a square with a 1rem radius and a hairline ring, on a white face, so cutout portraits read in dark mode.
- **Optional flip:** a two-sided card that turns over to the logo on hover (tap on touch), in 600ms on the house easing. With reduced motion, the logo cross-fades instead.
- **Optional verified seal:** 18px, an even twelve-point scalloped shape in `#1d9bf0` with a white check. A 1.75px ring in the page color and a soft drop shadow separate it from the photo. Its center sits on the curve of the photo's top right corner, and it stays still while the card flips.

## Forms

- **Fields:** inputs on `--page` inside a `--surface` panel, so they read as wells.
- **Text size:** 16px, so phones don't zoom in.
- **Labels:** sit above fields, in sentence case. Mark an optional field with a faint "(optional)" instead of marking required ones.
- **Character count:** shown as a faint `0 / 1500` on the label line.
- **Submit button:** says what will happen ("Open in email app"), with a faint line under it saying what won't ("Nothing is sent from this site.").
