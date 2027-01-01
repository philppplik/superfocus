# Branding

## Signet

The Superfocus signet is an aperture: four circular arcs around a square
focal point. The arcs are the act of focusing, narrowing attention from
all sides; the square is the task, the one concrete block in the middle
of the day. It is an original geometric construction, not derived from
any existing product logo.

Construction (512 grid, see `brand/construction.svg`):

- Ring radius 160, stroke 56, centered at 256/256.
- Four arcs of 62 degrees, centered on the diagonals (45, 135, 225, 315
  degrees), leaving 28-degree gaps on the cardinal axes.
- Center square 72x72 with corner radius 16.
- Clear space: one center-square width on all sides. Minimum size:
  16 px digital, 6 mm print.

## Color

Gold was removed. It read as decoration and reward, not as focus. The
brand color is **Iris**, a calm indigo-violet: cool hues are associated
with calm, stability, and concentration, and desaturated mid-brightness
tones lower arousal instead of stimulating. Iris also separates
Superfocus clearly from warm, gamified productivity tools.

| Token | Value | Use |
| --- | --- | --- |
| Iris | `#6E6BF2` | Primary brand color |
| Iris light | `#8B89FF` | Accent on dark surfaces |
| Iris dark | `#5653D6` | Accent on light surfaces |
| Ink | `#101116` | Dark ground, text on light |
| Paper | `#F5F5F7` | Light ground, text on dark |

Goal colors form a calm palette around Iris (teal, green, coral, pink,
blue) and never use gold.

## Variants

All masters are SVG in `brand/`, with PNG exports next to them:

- `signet-color`, `signet-mono-black`, `signet-mono-white`
- `signet-on-dark`, `signet-on-light`
- `lockup-dark`, `lockup-light`, `lockup-mono-black`,
  `lockup-mono-white` (signet plus wordmark)
- `app-icon` (rounded square, ink ground), `favicon` plus PNG sizes
- `construction` (grid sheet), `brand-board` and `social-banner`
  (mockups)

- `app-icon-dark`, `app-icon-light`, `signet-on-iris`, `avatar`,
  `avatar-iris`
- `lockup-stacked-dark`, `lockup-stacked-light`, `wordmark-dark`,
  `wordmark-light`, `wordmark-mono-black`, `wordmark-mono-white`
- `pattern-dark`, `pattern-light` (aperture grid)
- `og-image` (1200x630) and `github-social-preview` (1280x640)

The public site in `site/` (landing page, privacy, imprint, presskit)
ships these assets under `site/assets/` and is deployed to GitHub Pages
at `/`, with the web app under `/app/`; see
[deployment.md](deployment.md). The presskit page is the public brand
guide.

Mono variants are plain black and plain white with no tint. The signet
must work in mono first; color is an enhancement, never a requirement.

## Wordmark and type

"Superfocus" in a geometric sans (Inter or system equivalent), semibold,
tight tracking, sentence case. UI type follows the same family. No
eyebrows, no uppercase letter-spaced labels anywhere in the brand.

## Rules

- Do not stretch, rotate, outline, or recolor the signet outside the
  palette. Do not add shadows, gradients, or effects.
- Do not place the signet on busy imagery. Ink or Paper grounds only.
- No emojis in brand assets, documentation, or product copy.
