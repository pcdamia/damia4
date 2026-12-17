import { TestBed } from '@angular/core/testing';
import { CatalogProduct, matchesQuery } from './catalog.service';
import { MAX_QTY, MAX_QUOTE_LINES, QuoteListService } from './quote-list.service';

const product = (partNumber: string, title = `Item ${partNumber}`): CatalogProduct => ({ partNumber, title, manufacturer: 'Acme' });

describe('QuoteListService', () => {
  let quote: QuoteListService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    quote = TestBed.inject(QuoteListService);
  });

  it('merges repeat additions of a part into one line with a higher quantity', () => {
    quote.add(product('A1'));
    quote.add(product('A1'));
    expect(quote.lines().length).toBe(1);
    expect(quote.qtyOf('A1')).toBe(2);
    expect(quote.itemCount()).toBe(2);
  });

  it('removes a line when its quantity is set below one or to junk', () => {
    quote.add(product('A1'));
    quote.add(product('B2'));
    quote.setQty('A1', 0);
    quote.setQty('B2', Number.NaN);
    expect(quote.lines()).toEqual([]);
  });

  it('caps quantity and rounds down fractions', () => {
    quote.add(product('A1'));
    quote.setQty('A1', 2.9);
    expect(quote.qtyOf('A1')).toBe(2);
    quote.setQty('A1', MAX_QTY + 500);
    expect(quote.qtyOf('A1')).toBe(MAX_QTY);
  });

  it('refuses new lines past the limit but still bumps existing ones', () => {
    for (let i = 0; i < MAX_QUOTE_LINES; i++) quote.add(product(`P${i}`));
    quote.add(product('EXTRA'));
    expect(quote.lines().length).toBe(MAX_QUOTE_LINES);
    expect(quote.has('EXTRA')).toBe(false);
    quote.add(product('P0'));
    expect(quote.qtyOf('P0')).toBe(2);
  });
});

describe('matchesQuery', () => {
  const switchItem: CatalogProduct = { partNumber: 'C1200-16P-2G', title: '1200 16 port GE PoE 2x1G', manufacturer: 'Cisco Systems' };

  it('requires every word and ignores case', () => {
    expect(matchesQuery(switchItem, 'cisco poe')).toBe(true);
    expect(matchesQuery(switchItem, 'cisco 48')).toBe(false);
  });

  it('matches part numbers and treats a blank query as everything', () => {
    expect(matchesQuery(switchItem, 'c1200-16p')).toBe(true);
    expect(matchesQuery(switchItem, '   ')).toBe(true);
  });
});
