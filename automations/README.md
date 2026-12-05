# C2B Studio — n8n & Custom Code Automation Suite

This folder contains ready-to-import **n8n** workflows paired with the custom Vercel Serverless relay at `/api/lead-webhook`.

## Architecture
1. Visitor submits any form on `code-to-build-dun.vercel.app` (Contact, ChatBot, Project Estimator, Schedule Meeting, Site Audit, Blueprint PDF, or Exit-Intent).
2. `src/lib/leadAutomation.js` scores the lead (`Hot` / `Warm` / `Nurture`), attaches UTM attribution, and sends a `POST` request to `/api/lead-webhook`.
3. `api/lead-webhook.js` validates the payload on the server and forwards it securely to `N8N_WEBHOOK_URL` with an optional `x-c2b-secret` header.

---

## Included n8n Workflows

1. **`1-inbound-lead-pipeline.json`**
   * Trigger: `POST /webhook/c2b-lead`
   * Normalizes & scores the lead, appends a row to Google Sheets CRM (`Leads` tab), sends an instant `< 1 min` personalized email auto-reply, and sends a Telegram alert (`🔥 HOT LEAD` for calls/high-intent).
2. **`2-auto-site-audit-pipeline.json`**
   * Trigger: `POST /webhook/c2b-audit` (or branch from Workflow 1 when `isAuditRequest === true`)
   * Runs Google PageSpeed Insights API (`mobile` performance, SEO, accessibility, LCP/FCP/TBT/CLS + top 3 savings opportunities) and emails a branded HTML audit report directly to the prospect.
3. **`3-followup-drip.json`**
   * Trigger: Every 6 hours
   * Checks Google Sheets for leads still in `New` status after 48 hours, sends a tailored follow-up email with a booking link, and updates status to `Followed Up`.

---

## Quick Setup (5 Minutes)
1. **Import into n8n:** In your n8n workspace (Cloud or self-hosted), click **Workflows → Import from File** and import the 3 JSON files in `automations/n8n/`.
2. **Connect Credentials:** Select your **Google Sheets**, **Gmail (or SMTP)**, and **Telegram (or Slack)** credentials inside the nodes and replace `YOUR_GOOGLE_SHEET_ID` / `YOUR_TELEGRAM_CHAT_ID`.
3. **Activate Workflow 1** and copy its **Production Webhook URL** (e.g. `https://your-n8n.app/webhook/c2b-lead`).
4. **Set Vercel Environment Variables:**
   * `N8N_WEBHOOK_URL` = your n8n Production Webhook URL
   * `N8N_WEBHOOK_SECRET` = any random secret string (optional)
5. **Redeploy** on Vercel. Every lead from your website now triggers your n8n automation pipeline automatically.
