# Site monitoring

How `livoplayer.com` is watched from outside. Part of the service monitoring in mASUm-Co/Livo#722 (#14).

## Fixed text

Every page has this tag in its `<head>`:

```html
<meta name="livo-monitor" content="livo-landing-online">
```

The uptime monitors look for `livo-landing-online`. It is not visible to visitors and it shows that
our site answered, not an error page of the proxy or the host.

- **Do not change or remove it**, also not in a redesign: the monitors would report a healthy site as down.
- It is set in `docusaurus/docusaurus.config.ts` (`headTags`).
- `npm run build` fails when the English or Turkish home page has lost it
  (`docusaurus/scripts/check-monitor-marker.mjs`).
- If it ever has to change, change the monitors right after the deploy.

## Monitors

Set up on 2026-12-24. The account belongs to mASUm and is on the free plan.

**UptimeRobot** (every 5 minutes, alarm by mobile push):

| Monitor | Address | Alarm when |
|---|---|---|
| Keyword | `https://www.livoplayer.com` | `livo-landing-online` is missing or the site is down |
| Keyword | `https://livoplayer.com` | `livo-landing-online` is missing or the site is down |
| Keyword | `https://api.livoplayer.com/v1/health` | `"ok"` is missing or the API is down |
| HTTP | `https://qr.livoplayer.com/health` | not HTTP 200 |

The keyword condition must be **"Keyword not exists"**. The opposite one reports a healthy site as down.

The free plan has no Telegram alarm and no SSL or domain expiry warning; the hourly check in
mASUm-Co/Livo-API-v2 gives those (`docs/MONITORING.md` there). Never write the account's keys or webhook addresses in this repository.

The public status page is `https://stats.uptimerobot.com/u3ZRwcsvy0`, linked in the footer as "Service
status". The free plan does not allow our own address (`status.livoplayer.com`).

To test the alarm without touching the site, set a wrong keyword on one monitor, wait for the push,
then set it back.

The whole plan is in mASUm-Co/Livo#722; the hourly API check is described in
`docs/MONITORING.md` of mASUm-Co/Livo-API-v2.
