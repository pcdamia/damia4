import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Server render modes per route.
 * - insights/:slug is parameterized with no known slug list → client-rendered.
 * - everything else is prerendered to static HTML at build time.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'insights/:slug', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
