import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  readonly theme = signal<Theme>('dark');

  init(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const saved = localStorage.getItem('damia-theme') as Theme | null;
    // Dark is the default scheme; only honor an explicit saved choice.
    this.set(saved ?? 'dark');
  }

  set(t: Theme): void {
    this.theme.set(t);
    document.documentElement.setAttribute('data-theme', t);
    if (isPlatformBrowser(this.platformId)) localStorage.setItem('damia-theme', t);
  }

  toggle(): void { 
    this.set(this.theme() === 'light' ? 'dark' : 'light'); 
  }
}
