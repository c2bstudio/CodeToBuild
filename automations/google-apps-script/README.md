# $0/Month Automation Setup (Google Apps Script)

Run your entire CRM, instant auto-replies, automated 5-Point Site Audits, and 48-hour follow-up drip **100% free** inside your Google Sheet—no n8n subscription or server required.

## 3-Minute Setup

1. **Open Apps Script from your Google Sheet:**
   * Open your Sheet (`Leads` CRM) → click **Extensions → Apps Script**.
   * Delete any starter code in `Code.gs` and paste the entire contents of [Code.gs](file:///p:/C2B/automations/google-apps-script/Code.gs).
   * *(Optional)* Fill in `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` at the top if you want instant Telegram phone alerts.
   * Click **Save** (`Ctrl+S`).

2. **Initialize the `Leads` Tab:**
   * In the top toolbar dropdown, select **`setupSheet`** and click **Run** (grant Google Sheets & Gmail permissions when prompted).
   * This automatically creates the **`Leads`** tab and bold header row.

3. **Deploy as a Web App:**
   * Click **Deploy → New deployment** → Select type: **Web app**.
   * **Execute as:** `Me`
   * **Who has access:** `Anyone`
   * Click **Deploy** and copy the **Web app URL** (looks like `https://script.google.com/macros/s/.../exec`).

4. **Connect to Vercel:**
   * In **Vercel → Project Settings → Environment Variables**, set:
     * `N8N_WEBHOOK_URL` = *(paste your Google Apps Script Web App URL)*
   * Click **Redeploy** once in Vercel.

5. **Enable 48-Hour Follow-Up Drip (Optional):**
   * In Apps Script left sidebar, click **Triggers (clock icon) → Add Trigger**.
   * Function: **`send48HourFollowUps`** | Event source: **Time-driven** | Type: **Hour timer** | Interval: **Every 6 hours** → **Save**.

## Connecting the C2B CRM (optional)

* In Apps Script, **Project Settings → Script Properties → Add script property**: `CRM_SYNC_SECRET` = a long random value (not the same as `WEBHOOK_SECRET`).
* After pasting a new `Code.gs`: **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The Web app URL stays the same.
* In the CRM, open **Settings → Google Sheet**, paste the Web app URL and the secret, and click **Connect**.
* The CRM calls `crm.ping`, `crm.export` and `crm.setStatuses` with that secret. It can read rows and set a lead's status to New, Contacted, Qualified, Unqualified or Converted; it can never send emails or book calls. Any status but New stops the 48-hour follow-up for that lead.
* The script adds a `crmRef` column at the end of the sheet, so the CRM brings each row in once. New leads are written by column name, so moving columns in the sheet is safe.

## New-lead alerts and test leads

* **Alerts:** every lead is emailed to `LEAD_ALERT_TO` (top of `Code.gs`, default `hello@c2bstudio.in`) with its details, whether the auto-reply went out, and a link to the sheet. Replying to the alert replies to the lead.
* **Test leads:** set a row's `status` to `Test` (or add the address to `TEST_EMAILS`) and it never gets the 48-hour follow-up. Addresses at `example.com` and your own studio address are skipped automatically.
* After pasting a new `Code.gs`, redeploy with **Deploy → Manage deployments → Edit → New version**, so the web app URL stays the same.

## Sending replies from hello@c2bstudio.in

Auto-replies, audit reports and 48-hour follow-ups go out from `FROM_ADDRESS` (top of `Code.gs`) once Gmail can send as that address; until then they go out from the Gmail account. To turn it on:

1. Hostinger hPanel → **Emails** → create the mailbox `hello@c2bstudio.in`.
2. Gmail → **Settings → See all settings → Accounts and Import → Send mail as → Add another email address**. Name `C2B Studio`, address `hello@c2bstudio.in`. SMTP server `smtp.hostinger.com`, port `465`, SSL, username `hello@c2bstudio.in`, the mailbox password. Confirm with the code Hostinger's webmail receives.
3. Paste the new `Code.gs`, save, run any function once to approve the new Gmail permission, then **Deploy → Manage deployments → Edit → New version**.

## Sending visitor replies through Hostinger (recommended)

With the Gmail alias above, replies still count against the Gmail account's sending limits: if Gmail limits the account, visitors stop getting their confirmations. To send them through the `hello@c2bstudio.in` mailbox itself, add these in **Vercel → Project → Settings → Environment Variables** (Production), then redeploy:

| Name | Value |
|---|---|
| `SMTP_HOST` | `smtp.hostinger.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `hello@c2bstudio.in` |
| `SMTP_PASS` | the mailbox password (mark it **Sensitive**) |
| `SMTP_FROM_NAME` | `C2B Studio` |

How it works: `/api/lead-webhook` tells the Apps Script it can send the reply (`replyBySmtp`). The script saves the lead, books the call, builds the reply and hands it back. Vercel answers the visitor, then sends the reply through Hostinger and tells the script (`notify` with `smtpSent`), which sends the studio alert. If the SMTP send fails, the script sends the reply from Gmail instead. Site-audit emails still go out from the Apps Script. The alert's "Auto-reply to them" line reads `sent (Hostinger)` when the mailbox sent it.

Without `SMTP_PASS`, nothing changes: the Apps Script sends replies as before.

## Every email from hello@c2bstudio.in

`relayMail` sends the script's other emails (new-lead alerts, 48-hour follow-ups, site audits) through the website's `/api/send-mail` relay, so they also go out from `hello@c2bstudio.in` through Hostinger. The relay uses the same `N8N_WEBHOOK_SECRET` the script already has and the Vercel `SMTP_*` variables; it only sends from the studio mailbox, one email per call, at most 200 an hour. If the relay can't be reached, the script sends through Gmail as before. Alerts and replies go to `hello@c2bstudio.in`.
