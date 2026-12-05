// Only the public GitHub Pages interface may call these browser APIs.
const origin = 'https://hellxbone.github.io';
const paths = new Set(['/api/vote', '/api/groups', '/api/notifications', '/api/lightning', '/api/bonuses']);
export async function withPagesCors(request, next) {
  const url = new URL(request.url);
  if (!paths.has(url.pathname) || request.headers.get('Origin') !== origin) return next();
  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '600',
    'Vary': 'Origin',
  };
  if (request.method === 'OPTIONS') return new Response(null, {status:204, headers});
  const response = await next();
  const result = new Response(response.body, response);
  for (const [name,value] of Object.entries(headers)) {
    if (name === 'Vary') { const vary=result.headers.get(name); result.headers.set(name,vary ? vary+', Origin' : value); }
    else result.headers.set(name,value);
  }
  return result;
}
