import {Component, inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

export interface DialogData {
  message: string,
  buttonText: string
}

@Component({
  selector: 'app-info-popup',
  templateUrl: './info-popup.component.html',
  styleUrls: ['./info-popup.component.scss'],
  standalone: true,
})
export class InfoPopupComponent {
  readonly #dialogRef = inject(MatDialogRef<InfoPopupComponent>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);

  closeDialog() {
    this.#dialogRef.close();
  }
}
