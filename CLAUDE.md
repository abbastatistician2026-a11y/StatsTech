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

- Instagram: https://www.instagram.com/statstechsolutions.in/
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
- The top of both sites copies the layout of unicorntravelandtourism.com (the owner's reference):
  1. `.hs`: a full-width slider, one coloured slide per service (title, a Tamil line on Solutions,
     text, gold button, picture on the right). It moves on its own every 5 seconds, also on
     phones and with reduced motion; arrows, dots, a pause button and swipe. statstech.in has 4
     slides, solutions 6. Only the first slide uses `<h1>`. The Tamil line `.hs__alt` is on Solutions only.
  2. `.desk`: a white card over the bottom of the slider with service icons and a short enquiry
     form that opens WhatsApp (message in English).
  3. `.tk`: a thin text strip that scrolls across continuously ("running slide").
- The `.tk` strip and the `.marquee` rows list their items twice, and the second copy is
  `aria-hidden`. Keep both copies identical when editing.

## Languages

- **statstech.in is English only.** It has no language button, no Tamil text and an empty `TA`.
  Don't add Tamil to it.
- **solutions.statstech.in is English and Tamil.** It translates at the text-node level, using
  `const TA = { "English": "தமிழ்" }`. Any visible English text that is added or changed needs a
  matching `TA` entry, keyed by the exact English text with whitespace collapsed. Otherwise that
  text stays in English in Tamil mode. Brand names, URLs and software names stay in English.
  Avoid inline tags in the middle of a sentence, because each fragment is translated separately.
  Each slide also shows a Tamil line (`.hs__alt`), hidden in Tamil mode. Form messages reach
  the owner in English whatever language the visitor chose.

## Checking changes

Render both pages with Playwright at desktop (1440px) and phone (390px) widths, in English and
with `?lang=ta` (Solutions only), in light and dark themes. Check for page errors, for horizontal overflow on phones, and for any
untranslated English in Tamil mode.

## Look

Both sites have a light theme (white and soft tints) and a dark theme, with teal accents on
statstech.in and violet accents on solutions. See "Themes" below.

## Enquiry forms

Both sites send form enquiries to one Google Apps Script web app (`backend/google-apps-script.gs`),
which saves a row in the owner's Google Sheet and emails `statstech2023@gmail.com`. Its URL goes
in `FORM_ENDPOINT` in the `<script>` of **both** `index.html` files; while it is `""` the forms fall
back to `mailto:` / WhatsApp. The URL is not a secret. The page sends name, mobile, email, service,
requirement, time on site, visits, sections viewed, referrer, language, theme and device.
Setup steps are in the README ("Enquiries: saved to Google Sheets + email").

## Themes

Both sites have light and dark themes (`html[data-theme]`, sun/moon button `#themeToggle`,
saved in `localStorage.theme`, first visit follows `prefers-color-scheme`). Colours are the
variables in the `THEME: light + dark` block at the end of each `<style>`. Check changes in both themes.

## Secrets

The sites use no API keys, and none may be put in these files, because anyone can read a
website's files. Enquiries go to the Google Apps Script receiver (no key needed); WhatsApp and email links use `wa.me` and `mailto:`.

## Social media (StatsTech Solutions)

Read `social/README.md` before making posts. In short:

- **Image posts only, on Instagram only.** The owner said no videos (no Reels, no Shorts) and
  no YouTube for now (Buffer can only send videos to YouTube). Videos and voices are paused.
- Posting goes through the **Buffer** connector: organization "My organization"
  `6b37bee3dc263b98286c7f3e` (free plan, timezone Asia/Kolkata), Instagram channel
  `statstechsolutions.in` `6b37bfd7ff36e1dda271fb84`. YouTube channel `6b37c01cff36e1dda27209b7`
  is connected but not used.
- 3 posts a week: Monday, Wednesday and Friday at 19:00 IST. A scheduled task, "Weekly Instagram
  posts" (Thursdays 14:43 IST), makes and schedules them automatically and sends a summary.
- The owner keeps a planner: the claude.ai artifact "My planner"
  (slug `fd15d770-2bf0-45f9-bd0f-58c760aa555d`, with collections `items`, `plans` and `settings/main`).
  Its projects are "StatsTech websites" and "StatsTech Solutions marketing". When the owner asks,
  update it with the db_* tools.

## Demo websites (unlisted)

- `solutions.statstech.in/realestate-demo/`: a real estate demo website to show to clients (the first one
  was made for Imayam Promoters). It lives only in the `solutions-statstech` repo (folder `realestate-demo/`).
  It has `noindex`, and nothing on either site may link to it.
- **Only the company name "Imayam Promoters" and its logo (our redrawn `img/imayam-logo.svg`) are real.**
  Everything else is made up: places (Lakeview, Hillview, ..., "Demo District"), layouts, numbers,
  reviews, founder ("FOUNDER NAME"), phone numbers (+91 00000 0000x), email `sales@example.com`.
  All pictures are drawings (SVG in `img/`, made by a script) marked "Demo picture". The owner said:
  never use a real company's photos, phone numbers, emails, addresses, property names or history in a demo.
- Its enquiry form posts to the StatsTech receiver (`FORM_ENDPOINT`, site "Real estate demo website").
  `realestate-demo/backend/google-apps-script.gs` is a receiver for a client's own Google account: it emails
  `NOTIFY_EMAIL` and sends the visitor an automatic thank-you.
