import { TestBed } from '@angular/core/testing';
import { ProductArtComponent } from './product-art.component';

const SECTION_IDS = [
  'switches', 'wireless', 'routers-firewalls', 'racks-cabling-power', 'networking-other', 'surveillance', 'laptops-chromebooks',
  'computers', 'displays', 'storage', 'printers', 'accessories', 'other', 'licensing',
];

function render(kind: string): string {
  const fixture = TestBed.createComponent(ProductArtComponent);
  fixture.componentRef.setInput('kind', kind);
  fixture.detectChanges();
  return fixture.nativeElement.querySelector('svg').innerHTML;
}

describe('ProductArtComponent', () => {
  it('draws a different illustration for every catalog section', () => {
    expect(new Set(SECTION_IDS.map(render)).size).toBe(SECTION_IDS.length);
  });

  it('falls back to the generic box for an unknown section', () => {
    expect(render('something-new')).toBe(render('other'));
  });
});
