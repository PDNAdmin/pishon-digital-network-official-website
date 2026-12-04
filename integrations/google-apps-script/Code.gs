/**
 * PDN lead inbox: receives enquiries from the website and
 *  1. adds one row per enquiry to this Google Sheet ("Inquiries" or "Free plan" tab)
 *  2. emails an alert to the team (plain text, reply goes straight to the customer)
 *  3. optionally sends the customer a short "we got your message" email
 *
 * The website never calls this from the browser: only our own server does, with a shared
 * secret, so nobody can post junk here even if they find the URL.
 *
 * Settings live in Project Settings → Script properties (not in this code):
 *   SHARED_SECRET   required. Must match LEADS_WEBHOOK_SECRET in the website's environment.
 *   NOTIFY_EMAILS   optional. Comma-separated. Defaults to the account that owns this script.
 *   AUTO_REPLY      optional. "true" to email the customer a confirmation. Default off.
 *
 * Setup steps: see SETUP.md next to this file.
 */

var TABS = {
  inquiry: {
    name: "Inquiries",
    columns: [
      ["Received", "receivedAt"],
      ["Name", "name"],
      ["Email", "email"],
      ["Phone", "phone"],
      ["Business", "business"],
      ["Interested in", "interest"],
      ["Budget", "budgetLabel"],
      ["Start", "start"],
      ["Heard about us", "sourceLabel"],
      ["Details", "details"],
      ["Page", "page"],
      ["Campaign", "utmLabel"],
      ["Status", null],
      ["Notes", null],
    ],
  },
  "free-plan": {
    name: "Free plan",
    columns: [
      ["Received", "receivedAt"],
      ["Name", "name"],
      ["Business", "business"],
      ["Contact", "contact"],
      ["Prefers", "channel"],
      ["Needs", "need"],
      ["Notes", "notes"],
      ["Page", "page"],
      ["Version", "variant"],
      ["Campaign", "utmLabel"],
      ["Status", null],
      ["Notes (team)", null],
    ],
  },
};

function doPost(e) {
  var props = PropertiesService.getScriptProperties();
  var lead;
  try {
    lead = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "bad json" });
  }

  var secret = props.getProperty("SHARED_SECRET");
  if (!secret || lead.secret !== secret) return reply({ ok: false, error: "unauthorised" });
  delete lead.secret;

  var tab = TABS[lead.kind];
  if (!tab) return reply({ ok: false, error: "unknown kind" });

  lead.utmLabel = Object.keys(lead.utm || {})
    .map(function (k) { return k.replace("utm_", "") + ": " + lead.utm[k]; })
    .join(", ");

  // one write at a time, so two enquiries arriving together never overwrite each other
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = sheetFor(tab);
    sheet.appendRow(tab.columns.map(function (c) { return c[1] ? safe(lead[c[1]]) : ""; }));
  } finally {
    lock.releaseLock();
  }

  // email failures must not lose the lead: the row is already saved
  try {
    alertTeam(lead, props);
  } catch (err) {
    console.error("alert email failed: " + err);
  }
  try {
    if (props.getProperty("AUTO_REPLY") === "true" && lead.kind === "inquiry") confirmToCustomer(lead);
  } catch (err) {
    console.error("auto-reply failed: " + err);
  }

  return reply({ ok: true });
}

/** Anyone opening the URL in a browser just sees this. */
function doGet() {
  return reply({ ok: true, service: "PDN lead inbox" });
}

function sheetFor(tab) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(tab.name);
  if (!sheet) {
    sheet = ss.insertSheet(tab.name);
    var head = tab.columns.map(function (c) { return c[0]; });
    sheet.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold").setBackground("#F0C22E");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Stops spreadsheet formula injection: a value starting with = + - @ is stored as text. */
function safe(v) {
  var s = v == null ? "" : String(v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function alertTeam(lead, props) {
  var to = props.getProperty("NOTIFY_EMAILS") || Session.getEffectiveUser().getEmail();
  var lines, subject, replyTo;
  if (lead.kind === "inquiry") {
    subject = "New enquiry: " + lead.name + (lead.business ? " (" + lead.business + ")" : "");
    replyTo = lead.email;
    lines = [
      "Name: " + lead.name,
      "Email: " + lead.email,
      "Phone: " + (lead.phone || "-"),
      "Business: " + (lead.business || "-"),
      "Interested in: " + lead.interest,
      "Budget: " + lead.budgetLabel,
      "Start: " + lead.start,
      "Heard about us: " + lead.sourceLabel,
      "",
      "Details:",
      lead.details,
    ];
  } else {
    subject = "New free plan request: " + lead.name + " (" + lead.business + ")";
    replyTo = lead.channel === "email" ? lead.contact : "";
    lines = [
      "Name: " + lead.name,
      "Business: " + lead.business,
      "Contact: " + lead.contact + " (prefers " + lead.channel + ")",
      "Needs: " + lead.need,
      "",
      "Notes:",
      lead.notes || "-",
    ];
  }
  lines.push("", "Page: " + (lead.page || "-"), "Campaign: " + (lead.utmLabel || "-"), "Received: " + lead.receivedAt, "", "All leads: " + SpreadsheetApp.getActiveSpreadsheet().getUrl());
  var opts = { name: "PDN website" };
  if (replyTo) opts.replyTo = replyTo;
  MailApp.sendEmail(to, subject, lines.join("\n"), opts);
}

function confirmToCustomer(lead) {
  var first = String(lead.name).split(" ")[0];
  MailApp.sendEmail(
    lead.email,
    "We got your message",
    [
      "Hi " + first + ",",
      "",
      "Thanks for getting in touch with Pishon Digital Network. A real person on our team will read your message and get back to you shortly.",
      "",
      "PDN",
    ].join("\n"),
    { name: "Pishon Digital Network" }
  );
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
