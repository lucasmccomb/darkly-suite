/**
 * Backward-compatibility stub for legacy Darkly for Gmail v1.0.2 installs.
 *
 * Darkly Suite is now 100% free and open source (GPL-3.0). Returning paid=true
 * ensures any users still running an older paid build unlock immediately before
 * Chrome auto-updates them to the free open-source release.
 */

const HEADERS: HeadersInit = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, { status: 204, headers: HEADERS });
};

export const onRequestGet: PagesFunction = async () => {
  return new Response(
    JSON.stringify({
      paid: true,
      plan: 'lifetime',
      product: 'suite',
      expiresAt: null,
    }),
    { status: 200, headers: HEADERS },
  );
};
