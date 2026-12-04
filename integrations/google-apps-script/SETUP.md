# Connect the website forms to Google Sheets

Every enquiry from the website will land as a new row in a Google Sheet, and you'll get an email for each one. This takes about 10 minutes, once.

**Use the company Google account: adminteampdn@gmail.com.** Sign in to it before you start, and sign out of any other Google account in that browser window (or use a private window), so everything is created in the right account.

---

## 1. Create the sheet

1. Go to [sheets.new](https://sheets.new). A blank sheet opens.
2. Name it **PDN website leads** (click "Untitled spreadsheet" at the top left).

You don't need to add any columns. The script creates the "Inquiries" and "Free plan" tabs, with headings, when the first enquiry arrives.

## 2. Add the script

1. In the sheet, open **Extensions → Apps Script**. A new tab opens with a code editor.
2. Delete everything in the editor.
3. Open `Code.gs` (in this folder), copy all of it, and paste it into the editor.
4. Click the **Save** icon (or press Ctrl+S). Name the project **PDN lead inbox** if asked.

## 3. Add the secret

The secret is a password that makes sure only our website can add rows.

1. In the Apps Script tab, click the **gear icon (Project Settings)** on the left.
2. Scroll to **Script properties** and click **Add script property**.
3. Property: `SHARED_SECRET`. Value: the text after `LEADS_WEBHOOK_SECRET=` in the website's `.env.local` file (ask the developer for it). Copy it exactly, with no spaces.
4. Optional, add more properties the same way:
   - `NOTIFY_EMAILS`: who gets an email for each enquiry, separated by commas (for example `adminteampdn@gmail.com, someone@example.com`). If you leave it out, alerts go to adminteampdn@gmail.com.
   - `AUTO_REPLY`: set to `true` to send each customer a short "We got your message" email. Leave it out to keep it off.
5. Click **Save script properties**.

## 4. Publish it

1. Click **Deploy → New deployment** (top right).
2. Click the gear next to "Select type" and choose **Web app**.
3. Fill in:
   - Description: `v1`
   - Execute as: **Me (adminteampdn@gmail.com)**
   - Who has access: **Anyone**
4. Click **Deploy**.
5. Google asks for permission: click **Authorize access**, choose adminteampdn@gmail.com, then **Advanced → Go to PDN lead inbox (unsafe) → Allow**. ("Unsafe" only means Google hasn't reviewed your own script; it's yours.)
6. Copy the **Web app URL**. It ends in `/exec`.

"Anyone" is needed so our website's server can reach it. It's still protected: without the secret, the script refuses everything.

## 5. Give the URL to the website

Send the URL to the developer. It goes in:

- `.env.local` on the developer's computer, as `LEADS_WEBHOOK_URL=`
- the hosting dashboard's environment variables when the site goes live (both `LEADS_WEBHOOK_URL` and `LEADS_WEBHOOK_SECRET`)

## 6. Test it

Fill in the form on the website's `/contact` page. Within a few seconds you should see:

- a new **Inquiries** tab in the sheet, with the enquiry as a row
- an email titled **New enquiry: …**. Pressing Reply answers the customer directly.

If nothing arrives, check the email's spam folder first, then tell the developer.

---

## Changing the script later (important)

If you edit the code, publish it like this so the URL **stays the same**:

**Deploy → Manage deployments → pencil icon → Version: New version → Deploy.**

Do **not** use "New deployment" again: that creates a new URL, and the website would stop sending enquiries until it's updated.

## Day to day

- Use the **Status** and **Notes** columns to track who you've contacted.
- Don't rename the "Inquiries" or "Free plan" tabs. If you do, the script makes a fresh tab with the old name.
- The sheet holds people's personal details. Only share it with people who need it.
