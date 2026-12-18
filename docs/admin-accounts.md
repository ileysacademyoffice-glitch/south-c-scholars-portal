# Admin accounts: adding a second admin, and password recovery

Public sign-ups are **off** and must stay off. Admin access needs two things: a Supabase Auth user, and
`role = admin` in that user's **app_metadata** (which only you can set, from the dashboard/SQL, never the user).
The website and the database policies both check that same claim.

## Current state (checked against the live project)
`GET /auth/v1/settings` reports `disable_signup: true` and email as the only sign-in provider. If you ever want to
re-check: Dashboard -> Authentication -> Sign In / Providers -> **Allow new users to sign up = OFF**.

## One-time setup for password recovery
1. **Authentication -> URL Configuration**
   - Site URL: your real address (e.g. `https://www.yourschool.ac.ke`)
   - Redirect URLs: add `https://www.yourschool.ac.ke/reset-password` and, for testing, `http://localhost:5173/reset-password`
2. **Custom SMTP (important).** Supabase's built-in email sender is for testing: it is heavily rate-limited and,
   on a default project, only delivers to your own team's addresses. A second admin outside your Supabase team
   would never receive the recovery email. Set it under **Authentication -> Emails -> SMTP Settings**; with the Resend account from
   `docs/enquiry-alerts.md`: host `smtp.resend.com`, port `465`, user `resend`, password = the Resend API key,
   sender = an address on your verified domain.

## Add a second admin
1. Dashboard -> **Authentication -> Users -> Add user -> Create new user**
   - Their email, a random temporary password (they will replace it), tick **Auto Confirm User**.
   - Do **not** use "Invite user": its link signs the person in without a password, and this site has no invite-acceptance page.
2. In the **SQL Editor** grant the role:
   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'
   where email = 'second.admin@example.com';

   -- confirm who is an admin
   select email, raw_app_meta_data ->> 'role' as role, last_sign_in_at
   from auth.users order by created_at;
   ```
3. Tell them to open `/forgot-password`, enter their email and follow the emailed link to `/reset-password` to choose
   their own password. Then they sign in at `/login` and land on `/admin`. (Discard the temporary password.)

## Remove an admin / lock someone out
```sql
update auth.users set raw_app_meta_data = raw_app_meta_data - 'role' where email = 'former.admin@example.com';
```
They stay signed in until their token refreshes (up to an hour), but the database refuses their requests as soon as the token is renewed.
To cut them off immediately, also delete the user under Authentication -> Users. Keep at least two working admins so a lost password never locks the school out.

## How the recovery flow works (and what was verified)
- `/forgot-password` calls `supabase.auth.resetPasswordForEmail(email, { redirectTo: <site>/reset-password })`. It always shows
  the same "if an account exists…" message, so it never reveals which emails are registered.
- The emailed link opens `/reset-password` with a short recovery session; the page waits for Supabase's `PASSWORD_RECOVERY`
  event (or an existing session), asks for the new password twice (8+ characters), calls `updateUser`, signs out and sends
  the person to `/login?reset=1`, which says "Password updated".
- A reset link that is missing, expired or already used shows "Invalid reset link" with a way to request a new one.
- Because sign-ups are disabled, nobody can create an account from `/login`, `/forgot-password` or `/reset-password`;
  a signed-in user without the admin role sees "authorised administrators only" and the database rejects their requests.

Verified without sending anything: sign-ups are disabled on the project, and the code path above. **Not verified**
(needs a real email): the recovery email arriving, and the second account itself. Test it with the steps above and the checklist below.

## Test checklist (about 10 minutes)
- [ ] Settings show sign-ups OFF
- [ ] Redirect URLs and custom SMTP saved
- [ ] Second user created, role SQL run, `select` shows `admin`
- [ ] They request a reset at `/forgot-password`; the email arrives; the link opens `/reset-password`
- [ ] New password saved; they land on `/login` with "Password updated"; sign in goes to `/admin`
- [ ] A normal (non-admin) test user, if you make one, sees the "authorised administrators only" page
- [ ] Re-using the same reset link shows "Invalid reset link"
