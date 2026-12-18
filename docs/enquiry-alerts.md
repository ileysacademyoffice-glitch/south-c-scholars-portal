# New-enquiry email alerts

When someone submits the website enquiry form, the row is saved in the `Enquiry` table. A **Database
Webhook** then calls the **`enquiry-alert`** Edge Function, which emails the school office.
The enquiry is saved first, so a failed email never loses an enquiry.

```
Website form -> Enquiry table -> Database Webhook (INSERT) -> Edge Function -> Resend -> office inbox
```

Code: `supabase/functions/enquiry-alert/index.ts`. Project ref in the commands below: `iyhwtbylbqwxbijswbio`.

## 1. Email provider (Resend)
1. Create a free account at resend.com **using ileysacademy.office@gmail.com**.
   Until a domain is verified, Resend's test sender (`onboarding@resend.dev`) can only deliver to the email the
   Resend account was created with, which is exactly what we want here.
2. Create an API key (Sending access) and keep it for step 2.
3. Later, when the school has a domain: verify it in Resend, then set `ALERT_EMAIL_FROM` (below) to an address on it.

## 2. Secrets (server-side only)
Pick a long random string for the webhook secret, e.g. run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

```bash
npx supabase login
npx supabase link --project-ref iyhwtbylbqwxbijswbio
npx supabase secrets set RESEND_API_KEY=re_xxxxxxxx ENQUIRY_WEBHOOK_SECRET=<the random string>
```

| Secret | Required | Meaning |
|---|---|---|
| `RESEND_API_KEY` | yes | Resend API key |
| `ENQUIRY_WEBHOOK_SECRET` | yes | Shared secret; the webhook must send it in the `x-webhook-secret` header |
| `ALERT_EMAIL_TO` | no | Recipient. Default `ileysacademy.office@gmail.com` |
| `ALERT_EMAIL_FROM` | no | Sender, e.g. `ILEYS Academy <alerts@yourdomain.ac.ke>`. Default is Resend's test sender |
| `SITE_URL` | no | e.g. `https://www.yourschool.ac.ke`; adds an "Open the admin area" link to the email |

These live in Supabase, not in `.env` and not in the repository.

## 3. Deploy the function
```bash
npx supabase functions deploy enquiry-alert --no-verify-jwt
```
`--no-verify-jwt` is needed because the webhook does not send a user login token. The function protects itself
instead: it rejects any request without the correct `x-webhook-secret` (and refuses everything if the secret isn't set).
If the CLI asks for Docker, add `--use-api`.

## 4. Create the webhook
Dashboard -> **Database -> Webhooks -> Create a new hook**
- Name: `enquiry-alert`
- Table: `Enquiry`; Events: **Insert** only
- Type: **HTTP Request**, Method **POST**
- URL: `https://iyhwtbylbqwxbijswbio.supabase.co/functions/v1/enquiry-alert`
- HTTP Headers: keep `Content-Type: application/json` and **add** `x-webhook-secret` = the same random string as in step 2
- Timeout 5000 ms

## 5. Test
1. Submit a real enquiry on `/enquire` (use your own name/number). An email should arrive within a few seconds.
2. No email? Check, in order: Dashboard -> Edge Functions -> `enquiry-alert` -> **Logs**; Database -> Webhooks -> hook -> logs;
   resend.com -> Emails. Typical causes: secret mismatch (401 in the logs), missing `RESEND_API_KEY`, or a sender/recipient Resend rejects (502).
3. Spam protection still applies: the form's honeypot and the 3-per-phone-per-hour limit stop most junk before it reaches this function.

## 6. Optional: WhatsApp alert later
The function already contains an **off-by-default** WhatsApp step (WhatsApp Cloud API). It switches on only when
all four secrets exist:

```bash
npx supabase secrets set WHATSAPP_TOKEN=... WHATSAPP_PHONE_NUMBER_ID=... ALERT_WHATSAPP_TO=254110666412 WHATSAPP_TEMPLATE=new_enquiry
```

Needs a Meta Business account, a WhatsApp Business phone number, and an **approved message template** with one text
variable (WhatsApp does not allow free-text messages to start a conversation). A WhatsApp failure is logged and never blocks the email.
This part has not been run against the real WhatsApp service, only against a test stand-in.

## Security notes
- The function never returns or logs the secret or the API key. Enquiry text is HTML-escaped and the subject is one line.
- Rotate the webhook secret by running `secrets set` again and editing the webhook header to match.
