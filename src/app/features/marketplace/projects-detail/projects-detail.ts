import { Component } from '@angular/core';
import { DamiaButtonComponent } from '../../../shared/components/damia-button/damia-button.component';
import { PROJECTS_DATA } from '../marketplace.data';

@Component({
  selector: 'app-projects-detail',
  standalone: true,
  imports: [DamiaButtonComponent],
  templateUrl: './projects-detail.html',
  styleUrl: './projects-detail.scss',
})
export class ProjectsDetail {
  readonly projects = PROJECTS_DATA;
}
