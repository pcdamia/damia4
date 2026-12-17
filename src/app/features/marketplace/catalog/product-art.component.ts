import { Component, input } from '@angular/core';

/** Category illustration for a catalog card. The catalog has no product photos, so this stands in for one. */
@Component({
  standalone: true,
  selector: 'app-product-art',
  templateUrl: './product-art.component.html',
  styleUrls: ['./product-art.component.scss'],
})
export class ProductArtComponent {
  readonly kind = input.required<string>();
}
