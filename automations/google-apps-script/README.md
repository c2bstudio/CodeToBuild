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

## New-lead alerts and test leads

* **Alerts:** every lead is emailed to `LEAD_ALERT_TO` (top of `Code.gs`, default `hello.c2bstudio@gmail.com`) with its details, whether the auto-reply went out, and a link to the sheet. Replying to the alert replies to the lead.
* **Test leads:** set a row's `status` to `Test` (or add the address to `TEST_EMAILS`) and it never gets the 48-hour follow-up. Addresses at `example.com` and your own studio address are skipped automatically.
* After pasting a new `Code.gs`, redeploy with **Deploy → Manage deployments → Edit → New version**, so the web app URL stays the same.

## Sending replies from hello@c2bstudio.in

Auto-replies, audit reports and 48-hour follow-ups go out from `FROM_ADDRESS` (top of `Code.gs`) once Gmail can send as that address; until then they go out from the Gmail account. To turn it on:

1. Hostinger hPanel → **Emails** → create the mailbox `hello@c2bstudio.in`.
2. Gmail → **Settings → See all settings → Accounts and Import → Send mail as → Add another email address**. Name `C2B Studio`, address `hello@c2bstudio.in`. SMTP server `smtp.hostinger.com`, port `465`, SSL, username `hello@c2bstudio.in`, the mailbox password. Confirm with the code Hostinger's webmail receives.
3. Paste the new `Code.gs`, save, run any function once to approve the new Gmail permission, then **Deploy → Manage deployments → Edit → New version**.
