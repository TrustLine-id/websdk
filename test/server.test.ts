// @vitest-environment node
// Server rendering (e.g. Next.js): no window, document or HTMLElement.
import { afterEach, expect, it, vi } from 'vitest';
import { trustline } from '../src/index';

afterEach(() => vi.unstubAllGlobals());

it('works without a DOM', async () => {
  expect(typeof HTMLElement).toBe('undefined');
  const approved = { jsonrpc: '2.0', id: 1, result: { status: 'approved', certId: 'cert-1' } };
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ jsonrpc: '2.0', id: 1, result: { success: true, sessionId: 'sess-1' } }))
    .mockResolvedValueOnce(Response.json(approved));
  vi.stubGlobal('fetch', fetchMock);

  trustline.init({ clientId: 'client-123' });
  await expect(trustline.validate({ actionId: 'action-1', policyData: {} })).resolves.toEqual(approved);
});
