# Ryan Chen

Personal website built with Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3003.

## Production

```sh
npm run lint
npm run build
```

The site exports static files to `out/`, ready for any static hosting provider. Both the homepage and `/ten-and-twins/privacy/` work without a server.

To redeploy on the existing Nginx host after pulling changes:

```sh
./scripts/redeploy.sh
```

Run with Node.js/npm available and an account with write access to `/var/www`.
The script installs locked dependencies, lints, builds, and atomically switches
`/var/www/ryanjhchen` to a new release. It verifies the homepage and privacy page
through Nginx on port 3003 and restores the previous release if verification fails.
Only the active release and the immediately previous release are retained in
`/var/www` for rollback; older releases are removed after verification succeeds.
Nginx needs no restart.
The script deploys the current working tree; it does not pull or commit changes.

## Content

- Edit the introduction in `app/page.tsx`.
- Add catalog entries in `lib/apps.ts` and their icons in `public/apps/`.
- Add a privacy page at `app/<app-slug>/privacy/page.tsx` for each app.
- Ten & Twin's icon and privacy policy come from its iOS project. The policy covers local game storage and optional AdMob rewarded ads and is effective October 5, 2026, at `/ten-and-twins/privacy/`.

No App Store link is included because one has not been provided.

## VoxaView access service

The static export and the Node 22+ service deploy independently. Run
`node --test server/access.test.mjs` to test the service with mock grants.

On tencent, keep `/etc/voxaview-access.env` readable only by root (0600).
It contains `ACCESS_TOKEN` (generate with `openssl rand -hex 32`) and
`REVENUECAT_SECRET_KEY` (VoxaView v2 key with customer information read/write).
The service listens on 127.0.0.1:3014. In the Nginx server listening on
127.0.0.1:3003, keep this location alongside the static site.

```nginx
location = /voxaview/access {
    proxy_pass http://127.0.0.1:3014;
}
```

Install or update as root from the repository root.

```sh
install -Dm644 server/access.mjs /opt/voxaview/access.mjs
install -m644 server/voxaview-access.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable voxaview-access
systemctl restart voxaview-access
nginx -t && systemctl reload nginx
curl -fsS https://ryanjhchen.com/voxaview/access
```

The private invitation is `https://ryanjhchen.com/voxaview/access#<ACCESS_TOKEN>`.
Rotate the token and restart the service to invalidate old invitations.
Existing seven-day grants expire independently.
