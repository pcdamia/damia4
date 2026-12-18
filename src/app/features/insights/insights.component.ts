import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { INSIGHTS, InsightCard } from './insights.data';

const FEATURED_IDS = ['it-vendor-management', 'budget-planning', 'disaster-recovery-testing'];
const PAGE_SIZE = 12;

const FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'security', label: 'Security' },
  { value: 'continuity', label: 'Continuity' },
  { value: 'lifecycle', label: 'Lifecycle' },
  { value: 'vendors', label: 'Vendors' }
];

@Component({
  standalone: true,
  selector: 'app-insights',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './insights.component.html',
  styleUrls: ['./insights.component.scss']
})
export class InsightsComponent {
  readonly filterOptions = FILTER_OPTIONS;
  readonly selectedFilter = signal<string>('all');
  readonly currentPage = signal<number>(1);

  readonly insights = INSIGHTS;

  readonly featuredInsights = computed(() =>
    this.insights.filter(i => FEATURED_IDS.includes(i.id))
  );

  readonly libraryInsights = computed(() =>
    this.insights.filter(i => !FEATURED_IDS.includes(i.id))
  );

  readonly filteredLibrary = computed(() => {
    const filter = this.selectedFilter();
    const library = this.libraryInsights();
    if (filter === 'all') return library;
    return library.filter(i => this.matchesFilter(i, filter));
  });

  readonly displayedLibrary = computed(() => {
    const list = this.filteredLibrary();
    const page = this.currentPage();
    return list.slice(0, page * PAGE_SIZE);
  });

  readonly hasMore = computed(() => {
    const list = this.filteredLibrary();
    const page = this.currentPage();
    return list.length > page * PAGE_SIZE;
  });

  setFilter(value: string): void {
    this.selectedFilter.set(value);
    this.currentPage.set(1);
  }

  loadMore(): void {
    this.currentPage.update(p => p + 1);
  }

  private matchesFilter(insight: InsightCard, filter: string): boolean {
    switch (filter) {
      case 'security':
        return insight.category === 'Security';
      case 'continuity':
        return insight.category === 'Data Protection';
      case 'lifecycle':
        return insight.category === 'Planning';
      case 'vendors': {
        const t = (insight.title + ' ' + insight.description).toLowerCase();
        return /vendor|procurement|licensing|asset|partnership/.test(t);
      }
      default:
        return true;
    }
  }
}
