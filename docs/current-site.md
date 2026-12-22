# The current site (talkwise.info), captured 2026-12-21

Reference for the redesign. Text lives in `src/content/site.ts`, images in `src/assets/`.

## Pages
| Path | Contents |
| --- | --- |
| `/` | Hero, "Let's get started" cards (About / Services / Team), team preview, testimonials, contact CTA, footer |
| `/about` | Practice description and photo |
| `/services` | 9 service cards (description on hover), then 3 under "Language development" |
| `/team` | 5 team members. Bianca Grobler and Chemoné Maré have since left and are not on the new site |
| `/contact` | Form posting to Formspree: `first`, `last`, `email`, `message` |

## Look
- Font: Poppins
- Accent: `#30D5C8`; input focus: `#FB86FF`; page background: `#F2F2F2`; hero overlay: `rgba(4,9,30,.7)`
- Logo is a pink and teal owl

## Images
| File | Used for |
| --- | --- |
| `logo.webp` | Nav and footer logo (favicon is `public/favicon.png`) |
| `hero-kids-talking.webp` | Home page hero (Gemini, transparent) |
| `card-*.webp` | Intro puzzle illustrations (Gemini, transparent) |
| `about-reading.webp` | About section illustration (Gemini, transparent) |
| `team-*.webp` | Team portraits (Gemini cutouts with the original embroidery restored) |

## Things to fix or confirm
- The new site replaces the contact form with a WhatsApp button. It opens a chat with 079 317 0432 (`whatsappNumber` in `src/content/site.ts`).
- Footer Facebook, WhatsApp and phone icons link nowhere. The real links and numbers are needed.
- No address, phone number, email or opening hours appear anywhere on the site.
- The home page preview mentions "Annica Botha", who is not on the team page.
- Ages, "26 years of experience" and "qualified 3 years ago" are out of date.
- Typos on the old site are fixed in `src/content/site.ts`.
- The viewport meta says `with=device-width`, so phones do not get a proper mobile layout.
- Pages share one title ("TalkWise") and have no meta description; images have no alt text.
