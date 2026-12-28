# Style profile: nine-lives-ikigai

Profile for `scss_style_guide.md` (§16). It holds every fact specific to nine-lives-ikigai (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-11. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`, `hooks/*`.

## 0.18 Layout audit

Routes `layout_audit.py` opens, at 375px, 768px, 1024px, 1280px and at each `$…-screen` value and one pixel less.

| Route | Note |
|---|---|
| `/` | Home page |
| `/adopt` | Adopt page |
| `/donate` | Donate page |
| `/foster` | Foster page |
| `/who-we-are` | Who We Are page |
| `/contact` | Contact page |
| `/adopt/8388` | Cat detail page |
| `/adopt/8420` | Cat detail page |
| `/privacy-policy` | Privacy policy page |

## 0.18 Layout audit exceptions

Intended, approved differences from the original build. A row ending in `@LOW-HIGH` covers only those widths, inclusive.

| Item | Reason |
|---|---|
| `bar li "Adopt" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar a "Adopt" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar li "Foster" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar a "Foster" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar li "Donate" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar a "Donate" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar li "Services" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar a "Services" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar li "Who We Are" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar a "Who We Are" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar li "Contact" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `bar a "Contact" { * } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `#header { rows } @768-1130` | The menu collapses below `$nav-screen` (1130px) and wrapped to two or three rows in the original; requested by the person (2026-12-04). |
| `#fixed-top { covered } @768-1129` | The original header wrapped to more rows than the collapsed menu and covered the first text; the collapsed menu does not. |
| `#fixed-top { bottom } @768-1129` | The collapsed menu has a different bar height from the original's wrapped navigation; requested by the person (2026-12-04). |
| `* { font-family }` | `$font-family` is `sans-serif`; the original named Oxygen first, loaded no font file and rendered sans-serif. |
| `bar li "Adopt" { * } @1130-1366` | From `$nav-screen` (1130px) up Adopt is the shared `.button` of the Nav pack, in uppercase, and the other entries are `.nav__link` text; owner decision S38, 2026-12-11. |
| `bar a "Adopt" { * } @1130-1366` | From `$nav-screen` (1130px) up Adopt is the shared `.button` of the Nav pack, in uppercase, and the other entries are `.nav__link` text; owner decision S38, 2026-12-11. |
| `bar li "Foster" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar a "Foster" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar li "Donate" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar a "Donate" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar li "Services" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar a "Services" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar li "Who We Are" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar a "Who We Are" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar li "Contact" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `bar a "Contact" { * } @1130-1366` | From `$nav-screen` (1130px) up the entries are `.nav__link` text of the shared Nav pack: uppercase, weight 600, 11px gaps and no 150px button box; owner decision S38, 2026-12-11. |
| `#fixed-top { bottom } @1130-1130` | At 1130px the original's 150px entries wrapped to two rows; the narrower `.nav__link` entries fit one row, so the bar is 66px; owner decision S38, 2026-12-11. |
| `#fixed-top { covered } @1130-1130` | At 1130px the original's 150px entries wrapped to two rows; the narrower `.nav__link` entries fit one row, so the bar is 66px; owner decision S38, 2026-12-11. |

## 1.1 Layout

```
src/styles/
├── main.scss                 entry: the only file that loads base/ and components/ partials
├── utilities/
│   ├── _index.scss           forwards functions, mixins, variables
│   ├── _variables.scss       every token
│   ├── _functions.scss       color(), theme()
│   ├── _mixins.scss          breakpoint(), lift-on-hover
│   ├── _site-mixins.scss     hover-highlight, icon-button, button-base
│   ├── _themes.scss          emits the theme custom properties
│   └── _helpers.scss         single-purpose utility classes
├── base/
│   ├── _app-root.scss        React mount point height
│   ├── _base.scss            element defaults, page shell, focus, reduced motion
│   └── _grid.scss            12-column flex grid
└── components/
    ├── _typography.scss  _flex.scss  _forms.scss
    ├── _header.scss  _header-tokens.scss  _header-extras.scss  _nav.scss  _nav-tokens.scss
    ├── _theme-toggle.scss  _theme-toggle-tokens.scss  _footer.scss  _footer-tokens.scss  _footer-extras.scss
    └── _buttons.scss  _accordion.scss  _cards.scss  _filters.scss  _gallery.scss  _sections.scss
```

## 1.4 Reference site

The reference site is the base site. The `utilities/` and `base/` partials, except those marked below, are copies of its files. Each copy changes only where this repository needs it.

| Partial | Relation to the base site |
|---|---|
| `utilities/_functions`, `_helpers`, `_index`, `_mixins` | identical |
| `utilities/_variables` | differs: palette groups `secondary` (with tones `lightest`, `darkest`, `deep`), `slate`, `mono`; site roles `accent`, `accent-bright`, `accent-deep`, `focus-ring`, `link-text`; `$gray-jet-*` and `$shade-25` tones, `$select-arrow-color`, `$radius-sm`, `$touch-target`, z-index tokens; no `$prose-*` tokens |
| `utilities/_site-mixins` | new here |
| `utilities/_themes` | identical |
| `base/_base` | identical |
| `base/_app-root` | new here |
| `base/_grid` | identical |
| `components/*` | this repository's own partials |
| `main.scss` | differs: loads this repository's partials |
| `_about`, `_projects`, `_prose` | base site only |

The checker does not compare this table; 1.4.3 covers it.

## 2.2 Token reference

| Group | Tokens |
|---|---|
| Palette | `$color-map`: `primary` (`lightest`, `light`, `mild`, `mid`, `dark`), `secondary` (`lightest`, `light`, `mid`, `dark`, `darkest`, `deep`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Translucent tones | `$gray-jet-50`, `$gray-jet-80`, `$gray-jet-95`, `$shade-25` |
| Form | `$select-arrow-color`, `$radius-sm`, `$touch-target` |
| Site roles | `$site-roles-light`, `$site-roles-dark` (`accent`, `accent-bright`, `accent-deep`, `focus-ring`, `link-text`) |
| Breakpoints | `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px, `$nav-screen` 1130px |
| Font | `$font-family` |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 0, `$header-height-mobile` 66px, `$footer-height` 55px |
| Controls | `$nav-toggle-size` 28px |
| Motion | `$transition` (`all 0.3s ease-out`) |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container`, `$button-return-top`, `$lightbox-overlay`, `$lightbox-overlay-close`, `$z-nav-toggle` (z-index) |

## 2.3 Derived values

`$header-height` is 0: the header is fixed, so the shared page shell reserves no top padding. The header is 66px tall: the header's `.button` box (16px line-height + 2 × `$space-sm` padding + 2 × 2px border = 42px) + 2 × `$space-sm` margins + the 2px border. `$header-height-mobile` is that height; below `$nav-screen` the hamburger (`$nav-toggle-size`) is placed from it. The theme toggle is 42px tall with `$space-sm` margins. A change to `.button` padding, line-height, or header margins updates the matching token in the same change.

The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1); `$footer-height` is its minimum. The scroll threshold `100` appears in `Header.tsx` and `ScrollToTop.tsx` and mirrors no CSS value.

## 3.1 Brand elements

`color()` applies to `.header-container`, `.footer-container`, anything inside them, the `.button--primary`, `.button--secondary`, `.button--gray` and `.button__return-top` fills, the form controls, `.service-card` (except `--alt`), `.xl-card`, `.section--primary`, `.section--dark`, the gallery buttons and the lightbox. Each of these elements, except the form controls, applies the dark theme's roles to its subtree with `@include theme-dark`, so `theme()` inside it resolves to dark values in both themes.

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f0f2f3` | gray-jet `#21262b` |
| `text` | Body text | gray-jet `#21262b` | gray-light `#f0f2f3` |
| `text-muted` | Secondary text | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `link` | Link text | primary-mild `#526a45` | primary-light `#a3b59a` |
| `focus` | Focus outline | primary-mild `#526a45` | primary-light `#a3b59a` |
| `border` | Structural lines | gray-mid `#5a6877` | gray-mid `#5a6877` |
| `border-subtle` | Dividers, card and panel borders | gray-mild `#a9b2bc` | gray-dark `#434c56` |
| `border-strong` | Borders that signal state | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `fill-strong` | Solid fills (unused here) | gray-jet `#21262b` | gray-mid `#5a6877` |
| `accent` | Yellow text and borders on the page surface: labels, meta, quotes, button borders, accordion text | secondary-deep `#6b5a00` | secondary-mid `#e5c100` |
| `accent-bright` | Button text and the open accordion item | secondary-deep `#6b5a00` | secondary-light `#ffd700` |
| `accent-deep` | Accordion trigger and filter chip border | secondary-deep `#6b5a00` | secondary-dark `#ccac00` |
| `focus-ring` | Focus outline on every control | primary-mild `#526a45` | gray-light `#f0f2f3` |
| `link-text` | Link text | primary-mild `#526a45` | primary-lightest `#d1dacc` |

## 3.4 Theme mechanics

An inline script in `index.html`'s `<head>` sets `data-theme` before first paint. The toggle is a component behind one flag: `THEME_TOGGLE` in `utils/theme.ts` (and `TOGGLE` in the `index.html` script) is `false`, so the site shows only in `DEFAULT_THEME` (`dark`, the site's original colors) and `Header.tsx` does not render `ThemeToggle.tsx`. With the flag `true` the component flips `data-theme` through `utils/theme.ts`, saves the choice, and follows the operating system until a choice is saved. `index.html` and `utils/theme.ts` hard-code the same `localStorage` key (`theme`), flag and default. The dark theme's page container carries a diagonal gradient (`gray-dark` to `gray-jet`, `_sections.scss`); the light theme keeps the flat `surface`.

A scoped band (3.1) sets the dark roles with `@include theme-dark`; the mixin comes from `utilities/_themes.scss`.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 13.58, 5.08, 5.33 | 13.58, 7.10, 7.00 |
| `accent`, `accent-bright`, `accent-deep` | 4.5 | 6.06, 6.06, 6.06 | 8.69, 10.87, 6.88 |
| `link-text` | 4.5 | 5.33 | 10.61 |
| `focus`, `focus-ring`, `border-strong`, `fill-strong` | 3 | 5.33, 5.33, 5.08, 13.58 | 7.00, 13.58, 7.10, **2.67** |
| `border`, `border-subtle` | none (structural) | 5.08, 1.91 | 2.67, 1.75 |

Light text (`#f0f2f3`) on the brand fill `#678557` is 3.69:1; on the input fill `#526a45` it is 5.33:1. The brand fills are existing design; the checker reads roles only.

Exempt role: dark `fill-strong` (2.67:1 against `surface`), listed in §15.9. No rule uses `fill-strong`.

**3.5.2** Accepted contrast pairs: the text and background colors below are the site's own colors (owner, 2026-12-26). The rendered audit lists a pair in this table as an exception and does not count it as a violation; any other pair still counts.

| Text | Background | Reason |
|---|---|---|
| `#ffd700` | `#678557` | Brand colors, 4.22:1 (owner, 2026-12-26). |
| `#f0f2f3` | `#ccac00` | Brand colors, 3.20:1 (owner, 2026-12-26). |
| `#ffd700` | `#a38900` | Brand colors, 3.66:1 (owner, 2026-12-26). |
| `#f0f2f3` | `#678557` | Brand colors, 3.68:1 (owner, 2026-12-26). |
| `#e5c100` | `#80a06f` | Brand colors, 2.59:1 (owner, 2026-12-26). |
| `#f0f2f3` | `#80a06f` | Brand colors, 4.00:1 (owner, 2026-12-26). |
| `#ffe34c` | `#678557` | Brand colors, 4.49:1 (owner, 2026-12-26). |
| `#e5c100` | `#678557` | Brand colors, 3.44:1 (owner, 2026-12-26). |

## 3.6 Color audit exceptions

Intended, approved differences from the original build's colors.

| Item | Reason |
|---|---|
| `.header-container .button--alt { * }` | Adopt is the shared `.button` of the Nav pack, not the gold-filled `.button--alt`; owner decision S38, 2026-12-11. |
| `.header-container .button--alt:hover { * }` | Adopt is the shared `.button` of the Nav pack, with its own hover; owner decision S38, 2026-12-11. |
| `.header-controls__nav-toggle input[type=checkbox]:focus-visible+span { outline }` | Renamed `.nav__toggle input[type=checkbox]:focus-visible+.nav__toggle-icon`; the outline is `2px solid #f0f2f3` as before. |
| `.nav-icon { background }` | Renamed `.nav__toggle-icon`, which sets `background-color`; the color is `#f0f2f3` as before. |
| `.nav-icon:after { background }` | Renamed `.nav__toggle-icon:after`, which sets `background-color`; the color is `#f0f2f3` as before. |
| `.nav-icon:before { background }` | Renamed `.nav__toggle-icon:before`, which sets `background-color`; the color is `#f0f2f3` as before. |

## 3.6 Color remap

Each row is an original color the new stylesheet holds as another value; the audit reads the original as the new value.

| Original | New | Reason |
|---|---|---|
| `#708090` | `#5a6877` | `slate` `mid` is `gray` `mid` (owner, 2026-12-14). |
| `#000000` | `#21262b` | `mono` `ink` is `gray` `jet` (owner, 2026-12-14). |

## 4.3 Image mixins

None.

## 5.4 Cascade order

None. No rule wins by load order.

## 7.1 Rows outside the grid

None.

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

None.

## 8.2 Hover and transitions

None.

## 9.1 Heading exceptions

None.

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

The theme toggle is 42px; return-to-top, the gallery buttons and `.thumbnail-button` are `$touch-target` (44px) except the 72px thumbnails; `.button` is 42px.

## 11.7 Status text

None. No component conveys status.

## 11.8 Expanding regions and tabs

The nav list expands below `$nav-screen` (1130px: the buttons wrap to two or more rows between 768px and there, measured by the person) (`.is-open` on `.nav__menu`, set by `Nav.tsx`). The accordion trigger sets `aria-expanded` (`AccordionItem.tsx`; styled by `.accordion-button[aria-expanded='true']`). The filter controls expand with `.filters__controls--open` (`Adopt.tsx`).

## 12.1 Layout components and generated rule

The layout component is `Layout` (`components/Layout.tsx`). The page-section component is `PageSection` (`components/PageSection.tsx`), rendering `.section > .section__content`. The one generated rule is the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height (the bottom padding of `#section-top`). Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `components/_theme-toggle.scss`, `components/_sections.scss` |
| `.fixed` | `Header.tsx` | `.header-container` | `_header.scss` |
| `.header-container--slim` | `Header.tsx` (`useScrolledPast`, 100px) | `.header-container` | `_header.scss`, `_theme-toggle.scss` |
| `.is-open` | `Nav.tsx` (the menu checkbox) | `.nav__menu` | `_nav.scss` |
| `.is-visible` | `ScrollToTop.tsx` (`useScrolledPast`, 100px) | `.button__return-top` | `_buttons.scss` |
| `.button__chip--active` | `FilterGroup.tsx` | `.button__chip` | `_buttons.scss` |
| `.filters__controls--open` | `Adopt.tsx` | `.filters__controls` | `_filters.scss` |
| `.thumbnail-button--active` | `CatGallery.tsx` | `.thumbnail-button` | `_gallery.scss` |
| `.button--primary` | `data/data.json` (`variant`) | a call-to-action button | `_buttons.scss` |
| `.button--secondary` | `data/data.json` (`variant`) | a call-to-action button | `_buttons.scss` |
| `.button--gray` | `data/data.json` (`variant`) | a call-to-action button | `_buttons.scss` |

Exempt from the `is-` prefix (4.1.2): `.fixed`, `.header-container--slim`, `.button__chip--active`, `.filters__controls--open`, `.thumbnail-button--active`, `.button--primary`, `.button--secondary`, `.button--gray`.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_typography` | element rules | Themed |
| `_flex` | `.flex-content`, `.flex--center`, `.flex--column-mobile` | Layout only |
| `_forms` | `.form__honeypot` | Brand fills |
| `_header` | `.header-container`, `.fixed`, `.button`, `.header-container--slim`, `.header-controls`, `.header-logo` | Brand bar |
| `_header-extras` | `.header-container`, `.button--primary` | Brand bar |
| `_nav` | `.nav__container`, `.nav__toggle`, `.nav__toggle-icon`, `.nav__menu`, `.is-open` | Brand bar |
| `_theme-toggle` | `.theme-toggle`, `.header-container--slim`, `.theme-toggle__icon`, `.theme-toggle__icon--sun`, `.theme-toggle__icon--moon` | Brand bar |
| `_footer` | `.footer-container`, `.footer-controls`, `.footer-signature`, `.social-icon__container`, `.social-icon` | Brand bar |
| `_footer-extras` | `.footer-container`, `.footer-signature` | Brand bar |
| `_buttons` | `.button`, `.button--primary`, `.button--secondary`, `.button--gray`, `.button__return-top`, `.is-visible`, `.button__chip`, `.button__chip--active` | Brand fills and text; themed chip |
| `_accordion` | `.accordion-button`, `.accordion-button__icon`, `.accordion-button__content` | Themed |
| `_cards` | `.flex-content`, `.card-grid`, `.cat-card`, `.cat-card__image`, `.cat-card__body`, `.cat-card__name`, `.cat-card__meta`, `.cat-card__description`, `.service-card`, `.service-card__number`, `.service-card__title`, `.service-card__description`, `.service-card__button`, `.xl-card`, `.xl-card__title` | Themed; service and xl cards brand |
| `_filters` | `.filters__bar`, `.filters__controls`, `.filters__controls--open` | Layout only |
| `_gallery` | `.cat-gallery`, `.cat-gallery__main`, `.cat-gallery__image`, `.cat-gallery__thumbnails`, `.thumbnail-button`, `.thumbnail-button--active`, `.gallery-button`, `.gallery-button--prev`, `.gallery-button--next`, `.gallery-button--lightbox-close`, `.cat-gallery__lightbox`, `.cat-gallery__lightbox-image`, `.cat-gallery__lightbox-counter` | Themed; buttons and lightbox brand |
| `_sections` | `.main-container`, `.content--center`, `.section`, `.section--hero`, `.section--hero-small`, `.section--primary`, `.section--dark`, `.section__title`, `.section__label`, `.section__body`, `.cat-card__description`, `.section__content`, `.section__quote`, `.section__cite`, `.section__embed-frame` | Themed; `--primary` and `--dark` bands brand |
| `_site-mixins` | `.center`, `.full` | None |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content`, `.skip-link` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0`, `.visually-hidden` | None |

Markup hooks with no rule: `.cat-card__cta`, `.cat-detail__meta`, `.section__group`, `.section__group-title`, `.section__hero`, `.section__hero--page`, `.section__item`, `.nav__toggle-switch`, `.content`.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. `PageSection` uses complete strings per variant. `CtaButton`, `FilterGroup` and `AccordionItem` build a class name from a template or from `data.json` variants (`button--primary`, `button--secondary`, `button--gray`); the checker does not resolve those, so section 12.2 lists each.

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:fill-strong` |
| `text-shadow files` | `components/_typography.scss` |
| `!important files` | `base/_base.scss`, `utilities/_helpers.scss` |

`theme key files`: the first file reads the key with `getItem('<key>')`; the second declares `STORAGE_KEY = '<key>'`. Paths are relative to `src/`. Markup roots are relative to `src/`; `.` is `src/` itself, `../index.html` is the file beside it.


---

# References

- Vite CSS and Sass: <https://vite.dev/guide/features>
- Sass interpolation, including custom property values: <https://sass-lang.com/documentation/interpolation/>
- Sass math module: <https://sass-lang.com/documentation//modules/math>
- CSS Color Adjustment Module Level 1 (`color-scheme`): <https://www.w3.org/TR/css-color-adjust-1/>
- WCAG 1.4.3 Contrast (Minimum): <https://w3c.github.io/wcag/understanding/contrast-minimum.html>
- WCAG 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Sass mixed declarations (`mixed-decls`): <https://sass-lang.com/d/mixed-decls>
