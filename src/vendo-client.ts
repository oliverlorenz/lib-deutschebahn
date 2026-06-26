import type { VendoClient } from './journey';

export type VendoClientConfig = {
  userAgent: string;
};

export async function createVendoClient(config: VendoClientConfig): Promise<VendoClient> {
  // new Function prevents TypeScript's CJS emit from transpiling import() to
  // require(), which would fail for ESM-only packages like db-vendo-client.
  // Node 22 handles the resulting native import() call correctly.
  const loadEsm = new Function('s', 'return import(s)') as (
    s: string,
  ) => Promise<Record<string, unknown>>;

  const { createClient } = await loadEsm('db-vendo-client');
  const { profile } = await loadEsm('db-vendo-client/p/dbnav/index.js');

  return (createClient as (p: unknown, u: string) => VendoClient)(profile, config.userAgent);
}
