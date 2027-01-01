# StatsTech websites: notes for Claude

This repository holds two static websites. Each is a single self-contained `index.html`, with
CSS, JS, the logo and the Tamil dictionary all inline. There is no build step.

| Site | File here | Live address | Published from |
|---|---|---|---|
| StatsTech: statistics only | `index.html` | https://statstech.in | this repo, via GitHub Pages |
| StatsTech Solutions: web, apps, marketing | `solutions/index.html` | https://solutions.statstech.in | repo `abbastatistician2026-a11y/solutions-statstech`, via GitHub Pages |

`solutions/index.html` in this repo is the master copy. After changing it, copy it unchanged to
`index.html` in the `solutions-statstech` repo (and `solutions/CNAME` to its `CNAME`) so the live
site updates. If that repo isn't attached to the session, say so and ask the owner to attach it.

## Contact details (the same on both sites unless noted)

Set in the `<script>` section of each `index.html`:

- `CONTACT_EMAIL`: `statstech2023@gmail.com` (both sites)
- `WHATSAPP_NUMBER`: statstech.in `918098247523`; solutions.statstech.in `919629241132`
  (digits only, with country code)

Social links, the same on both sites (contact section and footer icons):

- Instagram: https://www.instagram.com/statstech_official/
- LinkedIn: https://www.linkedin.com/company/stats-tech/
- YouTube: https://www.youtube.com/@statstech-y2x

When the owner changes any of these, update **both** sites in the same change.

## Content rules

- **statstech.in** covers statistics only: statistical analysis, data analysis, sample size and
  power calculation, and consultation. It also has one advert card for solutions.statstech.in.
  Word Games India must not appear on statstech.in, not even in its Tamil dictionary.
- **solutions.statstech.in** covers website and app design, development and maintenance,
  deployment and hosting, business analysis, social media page handling, and marketing,
  advertising and content. It has business packages (Monthly, Quarterly, Half-yearly, Annual),
  a portfolio (Unicorn Travel & Tourism, Unigo Pilot & Share Taxi apps, statstech.in,
  Word Games India), and one advert card for statstech.in.
- Plan prices currently read "Ask for price". Don't invent prices, client names, testimonials
  or statistics. Use only what the owner provides.
- Both sites open with a hero carousel (`.slider`) that slides by itself every 5 seconds, one slide per service, with tabs, arrows
  and swipe. It must keep moving on its own, also on phones and with reduced motion. statstech.in has 4 slides; solutions has 5. To add a
  slide, add a `.slide` and a matching `.slider__tab`. Only the first slide uses `<h1>`.
- Below it, both sites have a scrolling ticker (`.marquee`). Each row lists its items twice, and the second
  copy is `aria-hidden`. Keep both copies identical when editing.

## English / Tamil

Both pages translate at the text-node level, using `const TA = { "English": "தமிழ்" }` in each
file. Any visible English text that is added or changed needs a matching `TA` entry, keyed by
the exact English text with whitespace collapsed. Otherwise that text stays in English in
Tamil mode. Brand names, URLs and software names stay in English. Avoid inline tags in the
middle of a sentence, because each fragment is translated separately. Form messages reach the
owner in English whatever language the visitor chose.

## Checking changes

Render both pages with Playwright at desktop (1440px) and phone (390px) widths, in English and
with `?lang=ta`. Check for page errors, for horizontal overflow on phones, and for any
untranslated English in Tamil mode.

## Look

Both sites use a light theme: white and soft tints, with teal accents on statstech.in and violet
accents on solutions. The light-theme rules sit at the end of each `<style>` block
(search for `LIGHT THEME`).

## Secrets

The sites use no API keys, and none may be put in these files, because anyone can read a
website's files. Email and WhatsApp work through `mailto:` and `wa.me` links.
