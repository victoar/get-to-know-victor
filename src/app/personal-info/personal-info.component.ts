import {Component, computed, effect, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {state, style, trigger, transition, animate, AUTO_STYLE} from '@angular/animations';
import {InfoPopupComponent} from '../sub-components/info-popup/info-popup.component';
import {DataControllerService} from '../services/data-controller.service';
import {MatDialog} from '@angular/material/dialog';
import {WindowToolbarComponent} from '../sub-components/window-toolbar/window-toolbar.component';
import {TimelineComponent} from '../sub-components/timeline/timeline.component';
import {combineLatest} from 'rxjs';

const DEFAULT_DURATION = 500;

@Component({
  selector: 'app-personal-info',
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.scss'],
  animations: [
    trigger('collapse', [
      state('false', style({height: AUTO_STYLE, visibility: AUTO_STYLE})),
      state('true', style({height: '0', visibility: 'hidden'})),
      transition('false => true', animate(DEFAULT_DURATION + 'ms ease-in')),
      transition('true => false', animate(DEFAULT_DURATION + 'ms ease-out')),
    ]),
  ],
  standalone: true,
  imports: [WindowToolbarComponent, TimelineComponent],
})
export class PersonalInfoComponent {
  readonly #dataController = inject(DataControllerService);
  readonly #dialog = inject(MatDialog);

  personalInfoData = toSignal(
    combineLatest({
      education: this.#dataController.getEducationData(),
      experience: this.#dataController.getExperienceData(),
      projects: this.#dataController.getProjectsData()
    })
  );

  educationData = computed(() => this.personalInfoData()?.education);
  workExperienceData = computed(() => this.personalInfoData()?.experience);
  projectsData = computed(() => this.personalInfoData()?.projects);
  
  showDescriptionForEducation: boolean = false;
  showDescriptionForWorkExperience: boolean = false;
  showDescriptionForProjects: boolean = false;

  constructor() {
    effect(() => {
      console.log(this.educationData());
      console.log(this.workExperienceData());
    });
  }

  generateListHTML(items: string[]): string {
    if (items != null && items.length > 0) {
      let html = '<ul>';
      items.forEach((item) => {
        html += `<li>${item}</li>`;
      });
      html += '</ul>';
      return html;
    }
    return null;
  }

  toggleDescriptionForEducation() {
    this.showDescriptionForEducation = !this.showDescriptionForEducation;
  }

  toggleDescriptionForWorkExperience() {
    this.showDescriptionForWorkExperience = !this.showDescriptionForWorkExperience;
  }

  toggleDescriptionForProjects() {
    this.showDescriptionForProjects = !this.showDescriptionForProjects;
  }

  downloadCV() {
    // const fileName = 'Victor-Iacob-CV.pdf'; // Change this to your document name
    // const filePath = `assets/documents/Victor Iacob - CV.pdf`;
    // const link = document.createElement('a');
    // link.setAttribute('target', '_blank');
    // link.setAttribute('href', filePath);
    // link.setAttribute('download', fileName);
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
    this.openInfoDialog('My CV is being downloaded!', 'OK');
  }

  openInfoDialog(message: string, button: string): void {
    this.#dialog.open(InfoPopupComponent, {
      width: '300px',
      data: {
        message: message,
        buttonText: button,
      },
    });
  }
}
