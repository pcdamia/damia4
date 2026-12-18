import { RenderMode, ServerRoute } from '@angular/ssr';

/** Every route is prerendered to static HTML at build time. */
export const serverRoutes: ServerRoute[] = [
  { path: '**', renderMode: RenderMode.Prerender },
];
