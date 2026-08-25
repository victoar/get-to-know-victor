import {Component, inject} from '@angular/core';
import {DataControllerService} from '../services/data-controller.service';
import {WindowToolbarComponent} from '../sub-components/window-toolbar/window-toolbar.component';
import {HobbiesFolderComponent} from '../sub-components/hobbies-folder/hobbies-folder.component';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-hobbies',
  templateUrl: './hobbies.component.html',
  styleUrls: ['./hobbies.component.scss'],
  standalone: true,
  imports: [WindowToolbarComponent, HobbiesFolderComponent],
})
export class HobbiesComponent {
  readonly #dataControllerService = inject(DataControllerService);
  
  hobbiesData = toSignal(this.#dataControllerService.getHobbiesData());
}
