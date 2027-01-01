# StatsTech — Websites

This repository holds **two websites**:

| Website | Folder | What it is |
|---|---|---|
| **statstech.in** | the top folder (`index.html`) | Statistical analysis and consultancy only, plus one card that advertises StatsTech Solutions |
| **solutions.statstech.in** | `solutions/` (`solutions/index.html`) | StatsTech Solutions: website & app design, development, deployment, maintenance, and advertising & content creation |

Both are plain static sites: no build step, no database, no server. **Each website is one file,
`index.html`.** The design, the English/Tamil switch, the contact form and the logo are built into it,
so it looks complete even when it's the only file you open or upload.

```
index.html                ← statstech.in (everything is inside this file)
CNAME                     ← tells GitHub Pages this site is statstech.in
solutions/
  index.html              ← solutions.statstech.in (everything is inside this file)
  CNAME                   ← says "solutions.statstech.in" (used in Part 3 below)
assets/                   ← logo files for your own use; the websites don't need them
  logo.svg / logo.png           ← full logo (mark + "StatsTech")
  logo-mark.svg / logo-mark.png ← icon only (use as your LinkedIn / social profile picture)
```

---

## Step 0 — Preview on your computer

Download the project (on GitHub: **Code → Download ZIP**), unzip it, and double-click `index.html`
or `solutions/index.html`. Each opens in your browser exactly as it will look online.

## Step 1 — Contact settings: email and WhatsApp

Each website's contact settings are near the bottom of its `index.html`, at the top of the
`<script>` section:

```js
const CONTACT_EMAIL = "statstech2023@gmail.com";
const WHATSAPP_NUMBER = "918098247523";   // solutions/index.html has "919629241132"
```

| | statstech.in | solutions.statstech.in |
|---|---|---|
| Email | statstech2023@gmail.com | statstech2023@gmail.com |
| WhatsApp | +91 80982 47523 | +91 96292 41132 |
| Instagram · LinkedIn · YouTube | same accounts | same accounts |

WhatsApp numbers are written as **country code + number, digits only**. If a number is ever
left empty (`""`), every WhatsApp button on that site hides itself. With a number set, each site
shows:
- a green floating WhatsApp button at the bottom right;
- a "Chat with us on WhatsApp" link in the contact section;
- a **Send on WhatsApp** button next to **Send by email** on the enquiry form.

How enquiries reach you: the visitor fills in the form, then taps **Send on WhatsApp** or **Send
by email**. Their own WhatsApp or email app opens with the message already written and addressed
to you, and they press Send. The message fields always arrive in English, even when the visitor
used the Tamil version of the site.

### Are any keys or secrets exposed?

No. Neither website uses an API key, password or secret of any kind. Email and WhatsApp work
through ordinary `mailto:` and `wa.me` links, which need no keys. The only contact details in
the code, your email address and WhatsApp number, are ones you *want* visitors to see. So there's
nothing to move into a backend.

If you ever add a service that needs a secret key, such as a form service that emails you
automatically, an SMS gateway or a payment provider, that key must live on a server or in that
service's dashboard, **never** inside these `index.html` files. Anyone can read a website's files.

## English / தமிழ்

**statstech.in is in English only.** **solutions.statstech.in** has a **தமிழ் / English**
button in the menu bar, and each top slide shows its title in Tamil too. The visitor's choice is
remembered on their device. You can also share a link that opens straight in Tamil:
`https://solutions.statstech.in/?lang=ta`.

The Tamil text is in the `const TA = { … }` list in `solutions/index.html`. Each line reads
`"English text": "Tamil text",`. To change a Tamil translation, edit the right-hand side.
**If you change any English text on the page, change the left-hand side of its line to match
exactly**, otherwise that sentence will stay in English in Tamil mode. Brand names, web addresses
and software names such as SPSS and Python intentionally stay in English.

> The Tamil translations were written for you in one pass. Please have a native Tamil speaker
> read through the Solutions site once before you share them widely.

---

## Enquiries: saved to Google Sheets + email

The forms on both sites can send enquiries **straight from the website**. The visitor does not
have to open Gmail or WhatsApp. Each enquiry is then:

- checked: it needs a mobile number or an email address (or both), so empty enquiries are refused;
- **saved** as a new row in a Google Sheet (your enquiry database), and
- **emailed** to statstech2023@gmail.com with all the details: name, mobile number, email,
  service, requirement, which website and form, time spent on the site this visit, total time
  over all visits, number of visits, first visit date, sections viewed, where they came from,
  language, device and screen size. Press *Reply* in that email to answer the visitor.

The two sites share **one** receiver, a small free Google Apps Script that runs in your own Google
account. It needs no password or API key, so nothing secret is in the website files. The receiver's
code is in `backend/google-apps-script.gs`.

**Set it up once (about 5 minutes), signed in as statstech2023@gmail.com:**

1. Go to **sheets.google.com** and create a blank sheet. Name it `StatsTech enquiries`.
2. In the sheet, open **Extensions ▸ Apps Script**.
3. Delete the code you see. Copy everything in `backend/google-apps-script.gs` and paste it in.
   Click **Save** (the disk icon).
4. In the function box at the top choose **testSetup** and click **Run**. Google asks for permission:
   click **Review permissions**, choose your account, **Advanced ▸ Go to … (unsafe)**, then **Allow**.
   (Google shows "unsafe" for every script you write yourself; this one is yours.)
   A test row appears in the sheet and a test email arrives.
5. Click **Deploy ▸ New deployment**. Click the gear icon and choose **Web app**. Set
   *Execute as*: **Me**, and *Who has access*: **Anyone**. Click **Deploy** and copy the
   **Web app URL** (it starts with `https://script.google.com/macros/s/` and ends with `/exec`).
6. Send that URL to Claude, or paste it yourself into **both** `index.html` and
   `solutions/index.html`, in the line `const FORM_ENDPOINT = "";`. On Solutions, also copy the
   file to the solutions-statstech repository.

Until `FORM_ENDPOINT` is filled in, the forms still work the old way: they open the visitor's
email app, and the quick enquiry card opens WhatsApp.

**Later changes to the script:** after editing it, use **Deploy ▸ Manage deployments ▸ Edit ▸
Version: New version ▸ Deploy**. The URL stays the same.

**Privacy:** the sites say under the form that details are used only to reply. Time on site and the
other visit details are measured only inside the visitor's browser and are sent only when they submit a
form. No cookies and no tracking services are used.

## Step 2 — Put the site online (click-by-click)

### Why you can't find "hosting" options in GoDaddy

A **domain** (statstech.in) is only a name, like a phone number. A website also needs **hosting**:
a computer that stores `index.html` and shows it to visitors. If you bought only the domain from
GoDaddy, its account has no upload or File Manager option. That's normal.

You don't need to buy hosting. The plan below hosts the site **free on GitHub**, where the code
already lives, and then points **statstech.in** at it from GoDaddy. It has two parts:

- **Part 1 (GitHub):** turn the code into a live website.
- **Part 2 (GoDaddy):** connect statstech.in to that website.

Use a laptop or desktop browser. The phone apps hide some of these settings.

---

### Part 1 — Publish the site on GitHub Pages (about 5 minutes)

**1.1 Open the repository**

1. Go to **https://github.com** and sign in.
2. Open **https://github.com/abbastatistician2026-a11y/StatsTech**.

**1.2 Make the repository public** (GitHub's free plan only hosts websites from public repositories)

1. Click **Settings**, the ⚙️ tab in the row under the repository name (if you don't see it, click
   **⋯** at the end of that row).
2. Stay on the **General** page and scroll to the very bottom, to the red **Danger Zone** box.
3. Click **Change visibility → Change to public**, then confirm with the buttons and typing that
   GitHub asks for.
   The site files contain nothing private, only what visitors will see anyway.

**1.3 Turn on Pages**

1. Still in **Settings**, click **Pages** in the left menu, under *Code and automation*.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, open the first drop-down and select the branch that contains the website:
   **`claude/dreamy-turing-s5jrp2`**. If you've already merged the website into **`main`**,
   choose `main` instead.
4. In the second drop-down, keep **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and refresh the page. At the top it will say **"Your site is live at
   https://abbastatistician2026-a11y.github.io/StatsTech/"**. Click **Visit site** to check it.

**1.4 Tell GitHub your domain name**

1. On the same **Pages** settings page, find **Custom domain**.
2. Type `statstech.in` and click **Save**.
3. GitHub will show a red or yellow warning such as "DNS check unsuccessful". **That's expected**,
   because GoDaddy isn't connected yet. Leave this tab open and move on to Part 2.

---

### Part 2 — Connect statstech.in in GoDaddy (about 10 minutes)

**2.1 Open the DNS page of your domain**

1. Go to **https://www.godaddy.com** and click **Sign In**, top right.
2. Click your **name / profile icon** (top right) → **My Products**.
3. In the **Domains** section, find **statstech.in** and click **DNS**, or **Manage DNS**.
   If you only see the domain name, click it to open **Domain Settings**, then click the **DNS**
   tab at the top.
   (Shortcut: https://dcc.godaddy.com/control/portfolio → click **statstech.in** → **DNS** tab.)
4. You're now on the **DNS Records** page: a table with *Type, Name, Data, TTL* columns.

**2.2 Replace the "Parked" record**

1. In the table, find the row with **Type `A`**, **Name `@`**. Its Data usually says **Parked** or
   shows an IP number.
2. Click the **pencil ✏️ (Edit)** icon at the end of that row.
3. Replace the **Value / Data** with `185.199.108.153` and click **Save**.

**2.3 Add three more A records**

Click **Add New Record**, above the table on the right, and fill in:

| Type | Name | Value           | TTL                |
|------|------|-----------------|--------------------|
| A    | @    | 185.199.109.153 | 1 Hour (default)   |

Click **Save**. Then repeat **Add New Record** twice more with the values `185.199.110.153`
and `185.199.111.153`.

When you're done there should be **four** `A` records named `@`, ending in **108**, **109**,
**110** and **111**.

**2.4 Point "www" to GitHub**

1. Find the row with **Type `CNAME`** and **Name `www`**. Its Data usually says `@`.
2. Click **✏️ Edit**, change the **Value** to `abbastatistician2026-a11y.github.io`, and click **Save**.
   If there is no `www` row, use **Add New Record** with Type **CNAME**, Name **www** and that value.

**2.5 Remove anything that would override this**

- Scroll down the same DNS page to **Forwarding**. If **Domain** forwarding is set, click
  **Delete** or **Remove**.
- If GoDaddy shows **"Your domain is connected to Websites + Marketing / Airo"** (its website
  builder), disconnect that first. Otherwise GoDaddy keeps replacing your A record.
- **Don't touch** any **MX**, **TXT** or **NS** records. They're for email and the domain itself.

**2.6 Wait, then switch on the padlock 🔒**

1. DNS changes take **15 minutes to a few hours** (rarely up to 48 hours).
2. Go back to GitHub → **Settings → Pages**. When it says **"DNS check successful"**, tick
   **Enforce HTTPS**. If the box is greyed out, wait up to an hour for GitHub to issue the
   certificate, then refresh.
3. Open **https://statstech.in**. 🎉

---

### Updating the site later

Every change saved to the branch that Pages publishes, through GitHub's ✏️ edit button or an
upload, goes live automatically within about a minute. You never need to touch GoDaddy again.

### Troubleshooting

| What you see | What to do |
|---|---|
| GoDaddy's "This domain is parked" page | The old `A @ Parked` record is still there. Edit it as in 2.2. |
| GitHub 404 "There isn't a GitHub Pages site here" | Repeat 1.3, make sure the right branch is selected, and wait 2 minutes. |
| Page shows plain text or code | You're looking at the file on github.com. Use the *Visit site* link instead. |
| "Not secure" warning | Wait for "DNS check successful", then tick **Enforce HTTPS** (2.6). |
| Works at statstech.in but not www | Check the `www` CNAME record (2.4). |

### If you did buy GoDaddy Web Hosting (cPanel)

Use this only if **My Products** lists a **Web Hosting** plan, not just the domain.

1. **My Products → Web Hosting → Manage → cPanel Admin → File Manager**.
2. Open the **`public_html`** folder and delete placeholder files like `default.html`.
3. Click **Upload** and upload **`index.html`**. That one file is the whole website.
4. In cPanel, open **SSL/TLS Status** and click **Run AutoSSL** for the padlock.
In this case, skip Parts 1 and 2: GoDaddy connects the domain to its own hosting automatically.

### Part 3 — Publish solutions.statstech.in (about 10 minutes)

GitHub Pages gives **one web address per repository**, and this repository already serves
statstech.in. So the Solutions site needs **its own repository**. It's a one-time setup.

**3.1 Create the repository**

1. On github.com, click **+** (top right) → **New repository**.
2. Name it `solutions-statstech`, choose **Public**, and click **Create repository**.
3. On the new repository's page, click **uploading an existing file**.
4. Drag in **`index.html` and `CNAME` from this project's `solutions/` folder**, not the ones
   from the top folder. Then click **Commit changes**.

**3.2 Turn on Pages**

1. In the new repository: **Settings → Pages**.
2. Set **Source** to **Deploy from a branch**, **Branch** to **main**, folder **/ (root)**, then
   click **Save**.
3. Under **Custom domain**, type `solutions.statstech.in` and click **Save**.

**3.3 Add the subdomain in GoDaddy**

1. Open GoDaddy → **statstech.in** → **DNS**, the same page as in Part 2.
2. Click **Add New Record** and enter Type **CNAME**, Name **solutions**, Value
   **abbastatistician2026-a11y.github.io**, then click **Save**.
   Don't change the four `A` records or the `www` record. Those keep statstech.in working.
3. After 15 minutes to a few hours, tick **Enforce HTTPS** in the new repository's
   **Settings → Pages**. As before, it can take up to an hour before the box becomes clickable.

**Updating the Solutions site later:** edit `index.html` in the `solutions-statstech`
repository. Editing the copy in this repository's `solutions/` folder doesn't change
solutions.statstech.in, so keep the two copies in sync, or edit only the one in
`solutions-statstech`.

---

## Step 3 — Check it

- Open **https://statstech.in**, **https://www.statstech.in** and **https://solutions.statstech.in**.
  All three should load, with a padlock.
- Tap **தமிழ்** on each site, then check that it switches back with **English**.
- Test on your phone. The menu turns into a ☰ button.
- Send a test enquiry through the form.

## Step 4 (optional) — Professional email (e.g. info@statstech.in)

The site already works with your Gmail address, so this step is optional. If you later want an
address on your own domain, note that the domain doesn't include a mailbox. Choose one:

- **GoDaddy Professional Email / Microsoft 365**: buy it under **My Products → Email**. GoDaddy
  adds the DNS records for you.
- **Zoho Mail** (has a free plan for small teams): sign up at zoho.com/mail and add your domain.
  Zoho gives you **MX** and **TXT** records. Add them in **GoDaddy → DNS**, the same page as above.

Mail records (MX/TXT) and website records (A/CNAME) don't affect each other, so you can set up
both. Afterwards, change `CONTACT_EMAIL` in both `index.html` files to the new address. Gmail can also
fetch mail from that mailbox, so everything still arrives in statstech2023@gmail.com:
**Gmail → Settings → Accounts and Import → Check mail from other accounts**.

---

## Editing content later

Text is in each `index.html`, grouped by section with comments such as
`<!-- ============ SERVICES ============ -->`. After changing English text, update its
Tamil line too (see **English / தமிழ்** above).

**statstech.in** (`index.html`), statistics only
- **Top slider**: full-width slides that change by themselves every 5 seconds (Statistical Analysis, Data Analysis,
  Sample Size, Consultation). Visitors can also use the dots or arrows, or swipe on a phone.
  Search for `HERO:`. The quick enquiry card under it is `QUICK ENQUIRY DESK`.
- **Running slide**: the thin scrolling strip under the top section (search for `RUNNING SLIDE`).
  It lists its items twice. Change both copies the same way.
- **Statistical services**: the seven cards in the `SERVICES` section, with 1-on-1 Consultation
  as the wide card.
- **StatsTech Solutions advert**: the card at the end of the `SERVICES` section (search for
  `class="sol-ad`).
- **Instagram / LinkedIn / YouTube links**: the `CONTACT` section and the footer icons.

**solutions.statstech.in** (`solutions/index.html`)
- **Top slider**: Website, App, Maintenance, Social Media, Business Analysis, Packages. Search for
  `HERO:`. The quick enquiry card under it is `QUICK ENQUIRY DESK`.
- **Running slide**: the thin scrolling strip under the top section (search for `RUNNING SLIDE`).
- **Services**: the ten cards in the `SERVICES` section.
- **Business packages**: the `PLANS` section: an "Every plan includes" list and four plans
  (Monthly, Quarterly, Half-yearly, Annual). **To show prices**, replace each
  `<strong>Ask for price</strong>` with the price, for example `<strong>₹4,999 / month</strong>`.
  Clicking a plan's button preselects that plan in the enquiry form.
- **Our work**: each project is one `<article class="project">` block in the `WORK` section.
  The Unigo card has no link yet.
- **StatsTech advert**: the card just above the contact section (search for `class="st-ad`).

**Both:** colours for the light and the dark theme are at the end of the `<style>` section
(search for `THEME: light + dark`): `:root { … }` is the light theme and
`html[data-theme="dark"] { … }` is the dark theme. The sun/moon button in the menu bar switches
between them. Each visitor's choice is remembered on their device; on a first visit the site
follows their phone's or computer's setting.

The project pictures, the chart and the numbers shown in the design are illustrations, not
screenshots of the real sites or real client data.
