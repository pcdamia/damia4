import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  standalone: true,
  selector: 'app-digital-transformation-schools',
  templateUrl: './digital-transformation-schools.component.html',
  styleUrls: ['./digital-transformation-schools.component.scss']
})
export class DigitalTransformationSchoolsComponent {
  constructor(private metaService: Meta, private titleService: Title) {
    this.titleService.setTitle('Digital Transformation for Schools | Damia Technologies');
    this.metaService.updateTag({ name: 'description', content: 'Transform your school's technology infrastructure with our digital transformation solutions.' });
    this.metaService.addTags([
      { name: 'keywords', content: 'digital transformation, schools, education' },
      { property: 'og:title', content: 'Digital Transformation for Schools | Damia Technologies' },
      { property: 'og:description', content: 'Transform your school's technology infrastructure with our digital transformation solutions.' },
      { property: 'og:image', content: 'https://example.com/assets/insights/digital-transformation-schools.png' }
    ]);
  }
}
