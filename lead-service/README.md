# Green Cold lead service

GitHub Pages hosts the static site. A Cloudflare Worker stores inquiries and events in a private D1 database. Turnstile checks submissions on the server, and Resend accepts email notifications for sales. The website opens an email draft when the deployment has no endpoint or site key.

## Production setup

1. In this directory, copy `wrangler.example.toml` to `wrangler.toml`. Authenticate Wrangler to the authorized Cloudflare account and run `npx wrangler d1 create green-cold-inquiries`. Add the generated database ID to the local configuration.
2. Run `npx wrangler d1 execute green-cold-inquiries --remote --file=schema.sql`.
3. Create a Turnstile widget for `nakayesaa.github.io`. In Resend, verify the sending domain and set `SALES_FROM` to an address on it. Confirm `SALES_TO` with Green Cold.
4. Set `RATE_SECRET` (a randomly generated secret), `TURNSTILE_SECRET`, and `RESEND_API_KEY` via `npx wrangler secret put NAME`. Deploy with `npx wrangler deploy`.
5. Save the Worker HTTPS origin as the GitHub Actions repository variable `GC_LEAD_ENDPOINT` and the public widget key as `GC_TURNSTILE_SITE_KEY`. Run **Deploy GitHub Pages** from Actions. Credentials stay in Cloudflare.
6. Submit one authorized test inquiry from the deployed site and confirm its reference, matching D1 row, successful event, and receipt in the sales inbox. Remove the test record per the team's retention process.

Use D1 access restricted to authorized operators. Give sales inbox access only to the intake team. Apply Green Cold's agreed retention period to inquiries, events, backups, and inbox copies. Record lead qualification and sales stages in the existing sales register.

`full_pq_request` measures clicks to the form. Count submitted Full PQ requests from `leads` where `type = 'full-pq'`. `pq_lite_download` measures download clicks. Aggregate events by event, project, source, and date. GA-style unique visitor counts are outside this implementation. Review unnotified leads periodically using `SELECT id, created_at FROM leads WHERE notified_at IS NULL`. The Worker retries pending notifications every five minutes.
