import { Inject, Injectable, PLATFORM_ID, Renderer2, RendererFactory2 } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const THEME_KEY = 'ds-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private renderer: Renderer2;
  private isDark = false;
  private isBrowser: boolean;

  constructor(
    rendererFactory: RendererFactory2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);
    this.isBrowser = isPlatformBrowser(this.platformId);

    if (this.isBrowser) {
      // Só executa isso no browser
      const saved = localStorage.getItem(THEME_KEY);
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      this.isDark = saved ? saved === 'dark' : prefersDark;
      this.applyTheme();
    }
  }

  toggle(): void {
    if (!this.isBrowser) return; // evita erros no SSR
    this.isDark = !this.isDark;
    localStorage.setItem(THEME_KEY, this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    if (!this.isBrowser) return; // evita erros no SSR
    const body = document.body;
    if (this.isDark) {
      this.renderer.addClass(body, 'theme-dark');
    } else {
      this.renderer.removeClass(body, 'theme-dark');
    }
  }

  get dark(): boolean {
    return this.isDark;
  }
}
