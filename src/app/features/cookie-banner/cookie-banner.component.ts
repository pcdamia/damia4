import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CookieConsentService } from '../../services/cookie-consent.service';

@Component({
  standalone: true,
  selector: 'app-cookie-banner',
  imports: [CommonModule, RouterModule],
  templateUrl: './cookie-banner.component.html',
  styleUrls: ['./cookie-banner.component.scss']
})
export class CookieBannerComponent {
  constructor(public consent: CookieConsentService) {}
}
