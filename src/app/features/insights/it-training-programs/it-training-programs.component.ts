import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-it-training-programs',
  templateUrl: './it-training-programs.component.html',
  styleUrls: ['./it-training-programs.component.scss']
})
export class ItTrainingProgramsComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('IT Training Programs | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Enhance your IT skills with our comprehensive training programs.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'it training, programs, enhancement' },
      { property: 'og:title', content: 'IT Training Programs | Damia Technologies' },
      { property: 'og:description', content: 'Enhance your IT skills with our comprehensive training programs.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/it-training-programs.png' }
    ]);
  }
}
