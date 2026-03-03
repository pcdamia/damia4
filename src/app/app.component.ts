import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ChatbotComponent } from './features/chatbot/chatbot.component';
import { CookieBannerComponent } from './features/cookie-banner/cookie-banner.component';
import { GaTrackingService } from './services/ga-tracking.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, ChatbotComponent, CookieBannerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  mobileMenuOpen = signal(false);
  private navSub?: Subscription;

  constructor(private router: Router, private readonly ga: GaTrackingService) {}

  ngOnInit(): void {
    this.navSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((evt) => {
        this.closeMobileMenu();
        const url = evt.urlAfterRedirects;
        const hash = url.includes('#') ? url.split('#')[1] : null;
        if (hash) {
          setTimeout(() => {
            const el = document.getElementById(hash);
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        }
        this.ga.trackPageView(url);
      });
  }

  ngOnDestroy(): void {
    this.navSub?.unsubscribe();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(open => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
