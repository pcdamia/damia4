import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <div class="hero">
      <h1>Transforming Education and Business through Technology</h1>
      <p>Damia Technologies offers advanced education and business technology solutions that deliver significant improvements in outcomes for our clients, including enterprise/K-12/B2B settings. We provide specialized certifications like E-rate, regional IT expertise, and comprehensive managed services to ensure your organization stays ahead of the curve.</p>
      <button (click)="contactUs()">Contact Us Now</button>
    </div>
  `,
  styles: [`
    .hero {
      text-align: center;
      padding: 50px;
    }
    h1 {
      font-size: 2.5em;
      margin-bottom: 20px;
    }
    p {
      font-size: 1.2em;
      margin-bottom: 30px;
    }
    button {
      padding: 10px 20px;
      font-size: 1em;
      cursor: pointer;
    }
  `]
})
export class HomeComponent {
  contactUs() {
    // Implement navigation to the contact form
  }
}
