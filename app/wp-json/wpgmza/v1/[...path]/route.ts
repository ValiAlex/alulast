import ajax from '@/content/ajax.json';

// WP Go Maps loads its markers from the WordPress REST API; serve the captured responses.
const maps = ajax.maps as Record<string, unknown>;

export function generateStaticParams() {
  return Object.keys(maps).map((p) => ({ path: p.replace('/wp-json/wpgmza/v1/', '').split('/') }));
}

export async function GET(_req: Request, ctx: RouteContext<'/wp-json/wpgmza/v1/[...path]'>) {
  const { path } = await ctx.params;
  const body = maps[`/wp-json/wpgmza/v1/${path.join('/')}`];
  return body ? Response.json(body) : Response.json({ code: 'rest_no_route' }, { status: 404 });
}
