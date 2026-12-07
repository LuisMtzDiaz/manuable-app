import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SNACKBAR_TYPE } from '../../core/config/constants.config';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  private snackbar = inject(MatSnackBar);

  public showMessage(
    message: string,
    type: string = SNACKBAR_TYPE.info,
    duration: number = 4
  ): void {

    this.snackbar.open(message, 'Cerrar', {
      duration: duration * 1000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: [`snackbar-${type}`]
    });

  }

}
