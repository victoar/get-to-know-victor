import {Component, computed, inject} from '@angular/core';
import {DataControllerService} from '../services/data-controller.service';
import {WindowToolbarComponent} from '../sub-components/window-toolbar/window-toolbar.component';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [WindowToolbarComponent],
})
export class HomeComponent {
  readonly #dataControllerService = inject(DataControllerService);

  homePageData = toSignal(this.#dataControllerService.getHomePageData());

  firstName = computed(() => this.homePageData()?.firstName);
  lastName = computed(() => this.homePageData()?.lastName);
  title = computed(() => this.homePageData()?.title)
  paragraphs = computed(() => this.homePageData()?.paragraphs)

  logoClicked(logo: string) {
    switch (logo) {
      case 'linkedin':
        window.open('https://www.linkedin.com/in/victor-ștefan-iacob-943bb1182');
        break;
      case 'instagram':
        window.open('https://www.instagram.com/victor_iacob/');
        break;
      case 'github':
        window.open('https://github.com/victoar');
        break;
    }
  }
}
