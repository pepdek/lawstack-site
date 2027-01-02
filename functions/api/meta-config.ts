import type { PagesContext } from '../_lib/types';
import { jsonResponse } from '../_lib/meta';

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const pixelId = (context.env.META_PIXEL_ID || '').trim();
  const token = (context.env.META_CAPI_ACCESS_TOKEN || '').trim();
  if (!pixelId || !token) {
    return jsonResponse({ enabled: false }, 200);
  }
  return jsonResponse({ enabled: true, pixelId }, 200);
}
