import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

const page = `<!doctype html>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>VoxaView Premium</title>
<style>body{font:18px system-ui;margin:12vh auto;padding:24px;max-width:420px}a{display:inline-block;background:#1655bf;color:white;padding:14px 22px;border-radius:12px;text-decoration:none}</style>
<h1>VoxaView Premium</h1>
<p>Install VoxaView first, then open it here to activate seven days of complimentary access. No payment or renewal.</p>
<a hidden>Open VoxaView</a>
<script>
const token = location.hash.slice(1);
const link = document.querySelector('a');
if (/^[a-f0-9]{64}$/.test(token)) {
  link.href = 'voxaview://access/' + token;
  link.removeAttribute('hidden');
} else {
  document.querySelector('p').textContent = 'Open the complete invitation link on your phone.';
}
</script>`;

export function accessServer({ ACCESS_TOKEN, REVENUECAT_SECRET_KEY }, request = fetch) {
  if (!/^[a-f0-9]{64}$/.test(ACCESS_TOKEN) || !REVENUECAT_SECRET_KEY) {
    throw new Error('Set ACCESS_TOKEN (32 random bytes in hex) and REVENUECAT_SECRET_KEY.');
  }
  return createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.url !== '/voxaview/access') return res.writeHead(404).end();
    if (req.method === 'GET') {
      return res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
    }
    if (req.method !== 'POST') return res.writeHead(405).end();
    if (req.headers.authorization !== 'Bearer ' + ACCESS_TOKEN) return res.writeHead(403).end();

    const customer = req.headers['x-voxaview-customer'];
    if (typeof customer !== 'string' || !/^\$RCAnonymousID:[a-f0-9]{32}$/i.test(customer)) {
      return res.writeHead(400).end();
    }
    try {
      const result = await request(
        'https://api.revenuecat.com/v2/projects/proj83210396/customers/' +
          encodeURIComponent(customer) + '/actions/grant_entitlement',
        {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + REVENUECAT_SECRET_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            entitlement_id: 'entl1fe78163de',
            expires_at: Date.now() + 7 * 86400000,
          }),
          signal: AbortSignal.timeout(10000),
        }
      );
      if (!result.ok) console.error('RevenueCat grant failed', result.status);
      res.writeHead(result.ok ? 204 : 502).end();
    } catch {
      res.writeHead(502).end();
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  accessServer(process.env).listen(Number(process.env.PORT || 3014), process.env.HOST || '127.0.0.1');
}
