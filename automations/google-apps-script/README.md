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

6. **Connect the C2B CRM (optional):**
   * In Apps Script, **Project Settings → Script Properties → Add script property**: `CRM_SYNC_SECRET` = a long random value (not the same as `WEBHOOK_SECRET`).
   * After pasting a new `Code.gs`: **Deploy → Manage deployments → ✏️ edit → Version: New version → Deploy**. The Web app URL stays the same.
   * In the CRM, open **Settings → Google Sheet**, paste the Web app URL and the secret, and click **Connect**.
   * The CRM brings new rows in as leads every 5 minutes and writes status changes back to the sheet, so leads you've handled stop getting the 48-hour follow-up. The script adds a `crmRef` column so each row is brought in once.
