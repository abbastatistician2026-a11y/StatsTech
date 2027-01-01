/**
 * StatsTech enquiry receiver (Google Apps Script), used by BOTH websites:
 * statstech.in and solutions.statstech.in.
 *
 * What it does for every enquiry:
 *   1. saves it as a new row in the "Enquiries" tab of the Google Sheet it belongs to (your database);
 *   2. emails the details to NOTIFY_EMAIL.
 *
 * No passwords or API keys are needed: it runs inside your own Google account.
 * Setup steps are in README.md, "Enquiries: saved to Google Sheets + email".
 */
const NOTIFY_EMAIL = "statstech2023@gmail.com";
const SHEET_NAME = "Enquiries";
const COLUMNS = [
  "Received", "Website", "Form", "Name", "Email", "Mobile", "Service", "Requirement",
  "I am / Organisation", "Time on site (this visit)", "Total time on site", "Visits",
  "First visit", "Sections viewed", "Page", "Came from", "Language", "Theme", "Device", "Screen",
];
const KEYS = [
  null, "site", "form", "name", "email", "mobile", "service", "message",
  "extra", "timeOnSite", "totalTime", "visits",
  "firstVisit", "sections", "page", "referrer", "lang", "theme", "device", "screen",
];

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.website_hp) return json({ ok: true });                       // filled by spam bots only
    if (!d.name && !d.email && !d.mobile) return json({ ok: false, error: "empty" });

    // keep each value short and stop it being read as a spreadsheet formula
    const clean = (v) => String(v == null ? "" : v).slice(0, 3000).replace(/^[=+\-@]/, "'$&");
    const row = KEYS.map((k) => (k ? clean(d[k]) : new Date()));

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
      if (sh.getLastRow() === 0) { sh.appendRow(COLUMNS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold"); }
      sh.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    const esc = (v) => String(v == null ? "" : v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const rows = COLUMNS.map((label, i) => `<tr><td style="padding:6px 12px;color:#667;white-space:nowrap;vertical-align:top">${esc(label)}</td><td style="padding:6px 12px;color:#111">${esc(i === 0 ? new Date().toString() : row[i]).replace(/\n/g, "<br>")}</td></tr>`).join("");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || "");
    const mail = {
      to: NOTIFY_EMAIL,
      subject: `New enquiry from ${clean(d.site) || "website"}: ${clean(d.name) || "Visitor"}${d.service ? " (" + clean(d.service) + ")" : ""}`,
      htmlBody: `<div style="font-family:Arial,sans-serif;font-size:14px"><h2 style="margin:0 0 12px">New enquiry: ${esc(d.site)}</h2><table style="border-collapse:collapse">${rows}</table><p style="color:#889;margin-top:16px">Saved to the "${SHEET_NAME}" sheet.${emailOk ? " Reply to this email to answer the visitor." : ""}</p></div>`,
      name: `${clean(d.site) || "StatsTech"} website`,
    };
    if (emailOk) mail.replyTo = d.email;
    MailApp.sendEmail(mail);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Open the web-app address in a browser to check that it is running.
function doGet() {
  return json({ ok: true, message: "StatsTech enquiry receiver is running." });
}

// Run this once from the editor (Run ▸ testSetup) to give permission and get a test email.
function testSetup() {
  doPost({ postData: { contents: JSON.stringify({ site: "Test", form: "Setup test", name: "Test visitor", email: NOTIFY_EMAIL, mobile: "0000000000", service: "Test", message: "If you can read this, enquiries will reach you." }) } });
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
