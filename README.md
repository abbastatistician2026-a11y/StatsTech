# StatsTech — Website

The official website for **StatsTech** (statstech.in): statistical consultancy services and the
launch of **Word Games India**.

It is a plain static site, so there is no build step or database. Any web host can serve it.

**The whole website is one file: `index.html`.** The design, animations, contact form and logo
are all built into it, so it looks complete even if it is the only file you open or upload.
The `assets` folder only holds logo files for your own use (LinkedIn, documents and so on).

```
index.html          ← the complete website (styling and scripts are inside it)
assets/             ← logo files for your own use; the website doesn't need them
  logo.svg          ← full logo (mark + "StatsTech"), vector
  logo.png          ← full logo, 1200×288 transparent PNG (for documents, email signatures)
  logo-mark.svg     ← icon only, vector (used as the browser-tab icon)
  logo-mark.png     ← icon only, 400×400 PNG (use as your LinkedIn / social profile picture)
CNAME               ← tells GitHub Pages the domain is statstech.in (harmless elsewhere)
```

---

## Step 0 — Preview it on your computer

Download the project (on GitHub: **Code → Download ZIP**), unzip it, and double-click
`index.html`. It opens in your browser exactly as it will look online.

## Step 1 — Contact email (already set)

Enquiries go to **statstech2023@gmail.com**. This address is set near the bottom of `index.html`, at the start of the `<script>` section:

```js
const CONTACT_EMAIL = "statstech2023@gmail.com";
```

To use a different address later, change it there. The page picks it up everywhere it appears.

The contact form opens the visitor's own email app with their enquiry already filled in and
addressed to this email. It needs no server, so it works on every hosting option below.

---

## Step 2 — Put the site online

First check what you bought from GoDaddy. Sign in at **godaddy.com → My Products**:

- If you see **Web Hosting** or **cPanel** (not only the domain) → use **Option A**.
- If you see **only the domain `statstech.in`** → use **Option B** (free hosting). You don't need
  to buy GoDaddy hosting.

> Don't use GoDaddy's **Websites + Marketing** (website builder) product for this. It can't host
> your own HTML files.

### Option A — GoDaddy Web Hosting (cPanel)

1. **My Products → Web Hosting → Manage → cPanel Admin**.
2. Open **File Manager** and go into the **`public_html`** folder.
3. Delete any placeholder files there, such as a default `index.html` or `default.html`.
4. Click **Upload** and upload **`index.html`**. That single file is the whole website.
   (Uploading `CNAME` too is harmless but not needed on GoDaddy.)
5. When you bought hosting along with the domain, GoDaddy normally connects the domain
   automatically. Open **https://statstech.in**. A new domain can take up to an hour to work.
6. **HTTPS (padlock):** in cPanel, open **SSL/TLS Status**, select statstech.in and
   www.statstech.in, then click **Run AutoSSL**. Most GoDaddy plans include this. If yours doesn't,
   GoDaddy will offer to sell you an SSL certificate. Option B below includes HTTPS for free.

Each later update works the same way: upload the changed file to `public_html` and replace the old one.

### Option B — Free hosting on GitHub Pages + your GoDaddy domain

This code already lives in the GitHub repository `abbastatistician2026-a11y/statstech`.

**B1. Turn on GitHub Pages**

1. Merge this site into the repository's main branch.
2. On a free GitHub plan, the repository must be **Public** for Pages to work:
   **Settings → General → Danger Zone → Change visibility**. The site contains no secrets.
3. Open **Settings → Pages**. Under **Build and deployment**, set *Source* to
   **Deploy from a branch**, then choose branch **main** and folder **/ (root)**, and click **Save**.
4. In **Custom domain**, enter `statstech.in` and click **Save**.

**B2. Point the domain at GitHub (in GoDaddy)**

1. **godaddy.com → My Products → statstech.in → DNS** (or **Manage DNS**).
2. Delete any existing **A** record named `@`, such as GoDaddy's "Parked" record or a
   website-builder record.
3. Add these four **A** records:

   | Type | Name | Value            | TTL      |
   |------|------|------------------|----------|
   | A    | @    | 185.199.108.153  | 1 Hour   |
   | A    | @    | 185.199.109.153  | 1 Hour   |
   | A    | @    | 185.199.110.153  | 1 Hour   |
   | A    | @    | 185.199.111.153  | 1 Hour   |

4. Edit (or add) the **CNAME** record named `www` so that it points to
   `abbastatistician2026-a11y.github.io`.
5. Check **Forwarding** on the same page and remove any domain forwarding there. Forwarding
   overrides these records.
6. Wait from 15 minutes up to 24 hours. Then go back to GitHub **Settings → Pages**, wait for the
   green "DNS check successful", and tick **Enforce HTTPS**.

After that, every change you push to `main` goes live automatically within about a minute.

> Netlify and Cloudflare Pages work too: drag the project folder onto their dashboard and they
> show you the DNS records to add in GoDaddy.

---

## Step 3 — Check it

- Open **https://statstech.in** and **https://www.statstech.in**. Both should load, with a padlock.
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
both. Afterwards, change `CONTACT_EMAIL` in `index.html` to the new address. Gmail can also
fetch mail from that mailbox, so everything still arrives in statstech2023@gmail.com:
**Gmail → Settings → Accounts and Import → Check mail from other accounts**.

---

## Editing content later

All text is in `index.html`, grouped by section with comments such as
`<!-- ============ PRODUCTS ============ -->`.

- **Word Games India**: the `PRODUCTS` section. When the game is live, change the
  *"Get launch updates"* button's `href="#contact"` to the game's link, for example the
  Play Store page or `https://wordgames.statstech.in`.
- **Upcoming apps**: the three `pipeline__card` blocks under Word Games India.
- **Colours**: the `:root { … }` block at the start of the `<style>` section in `index.html`.
- **LinkedIn / YouTube links**: the `CONTACT` section and the footer `social` icons in `index.html`.

The game preview, chart and statistics in the hero and product sections are illustrative visuals,
not real client data.
