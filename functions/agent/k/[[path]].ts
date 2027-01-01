import type { Env } from '../../_lib/types';
import { kitsForSlug, resolveAgentLink } from '../../_lib/agent';
import { getProduct } from '../../../src/data/products';

interface Context {
  request: Request;
  env: Env;
  params: { path?: string[] };
}

function text(body: string, status = 200, filename?: string): Response {
  const headers: Record<string, string> = {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'no-referrer',
  };
  if (filename) headers['Content-Disposition'] = `attachment; filename="${filename}"`;
  return new Response(body, { status, headers });
}

const NOTICE =
  'Business templates for running a law firm. Not legal, tax, or financial advice. State rules vary, so check them with the state bar. Licensed to one firm. Do not share this link.';

export async function onRequestGet({ request, env, params }: Context): Promise<Response> {
  const [key = '', file, ...rest] = params.path ?? [];
  const link = await resolveAgentLink(env, key);
  if (!link || rest.length) {
    return text('This LawStack link is not active. The buyer can email team@lawstack.co with their Stripe receipt for a new one.', 404);
  }

  const kits = kitsForSlug(link.slug);
  const base = `${new URL(request.url).origin}/agent/k/${key}`;
  const load = (id: string) => env.DOWNLOADS.get(`text:${id}`, 'text');

  if (!file) {
    const lines = kits.map((id) => {
      const product = getProduct(id)!;
      return `## ${product.name}\n${product.promise}\n${base}/${id}.txt`;
    });
    const count = kits.length === 1 ? 'There is 1 kit.' : `There are ${kits.length} kits. Open each link below separately.`;
    return text(
      `# LawStack files for this firm\n\n${NOTICE}\n\n${count} Each one is plain text. Spreadsheets list every cell and its formula, so the math can be redone with the firm's own numbers.\n\n${lines.join('\n\n')}\n\n## Everything in one file\nLong. Some tools cut it off partway, so use the separate links when you can.\n${base}/all.txt\n`,
    );
  }

  if (file === 'all.txt') {
    const parts = await Promise.all(kits.map(load));
    if (parts.some((part) => !part)) return text('These files could not be loaded. Try again in a minute.', 503);
    return text(parts.join('\n\n---\n\n'), 200, new URL(request.url).searchParams.has('download') ? 'lawstack-for-your-agent.txt' : undefined);
  }

  const id = file.replace(/\.txt$/, '');
  if (!file.endsWith('.txt') || !kits.includes(id)) return text('That file is not part of this order.', 404);
  const body = await load(id);
  return body ? text(body) : text('This file could not be loaded. Try again in a minute.', 503);
}
