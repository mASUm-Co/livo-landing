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

## Monitors to create

In the uptime service (account owner: mASUm). They only work after the fixed text is deployed.

| Monitor | Address | Alarm when |
|---|---|---|
| Site | `https://www.livoplayer.com` | not HTTP 200, or `livo-landing-online` is missing |
| Site without www | `https://livoplayer.com` | not HTTP 200 after redirects, or `livo-landing-online` is missing |
| SSL certificate | both addresses | less than 14 days left |
| Domain | `livoplayer.com` | less than 14 days left |

Alarm after two failed checks in a row, by mobile push and Telegram. Never write the account's keys
or webhook addresses in this repository.

The API and QR service monitors are listed in mASUm-Co/Livo#722; the hourly API check is described in
`docs/MONITORING.md` of mASUm-Co/Livo-API-v2.
