import assert from 'node:assert/strict';
import test from 'node:test';
import { accessServer } from './access.mjs';

test('complimentary access requires a valid invitation and grants only the configured entitlement', async t => {
  const token = 'a'.repeat(64);
  const customer = '$RCAnonymousID:' + 'b'.repeat(32);
  const calls = [];
  const server = accessServer({ ACCESS_TOKEN: token, REVENUECAT_SECRET_KEY: 'server-only' },
    async (url, options) => {
      calls.push({ url, options });
      return new Response(null, { status: calls.length === 1 ? 201 : 403 });
    });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const endpoint = 'http://127.0.0.1:' + server.address().port + '/voxaview/access';
  const page = await (await fetch(endpoint)).text();
  assert.match(page, /voxaview:\/\/access\//);
  assert.ok(!page.includes(token) && !page.includes('server-only'));
  const redeem = (code, id) => fetch(endpoint, {
    method: 'POST', headers: { Authorization: 'Bearer ' + code, 'X-VoxaView-Customer': id },
  });
  assert.equal((await redeem('invalid', customer)).status, 403);
  assert.equal((await redeem(token, 'bad-id')).status, 400);
  assert.equal(calls.length, 0);
  const start = Date.now();
  assert.equal((await redeem(token, customer)).status, 204);
  const { url, options } = calls[0];
  assert.ok(url.endsWith('/customers/' + encodeURIComponent(customer) + '/actions/grant_entitlement'));
  assert.equal(options.headers.Authorization, 'Bearer server-only');
  const grant = JSON.parse(options.body);
  assert.equal(grant.entitlement_id, 'entl1fe78163de');
  assert.ok(grant.expires_at >= start + 604800000 && grant.expires_at <= Date.now() + 604800000);
  assert.equal((await redeem(token, customer)).status, 502);
});
