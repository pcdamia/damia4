import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

/**
 * Server/prerender configuration. Merged with the browser appConfig.
 * Note: Firebase is intentionally NOT initialized on the server — the browser
 * SDK is only needed at runtime in the browser, and all Firebase-touching code
 * is guarded with isPlatformBrowser.
 */
const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes))],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
