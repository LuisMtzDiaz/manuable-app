import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { lastValueFrom } from 'rxjs';

import { AuthService } from './features/auth/service/auth.service';
import { SnackbarService } from './shared/services/snackbar.service';
import { SNACKBAR_TYPE } from './core/config/constants.config';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {

  public authService = inject(AuthService);

  private router = inject(Router);
  private snackbarService = inject(SnackbarService);

  async logout() {

    const refreshToken = this.authService.obtenerRefreshToken();

    try {

      if (refreshToken) {

        const resultado = await lastValueFrom(
          this.authService.logout({
            refresh_token: refreshToken
          })
        );

        if (!resultado.success) {

          this.snackbarService.showMessage(
            'No fue posible confirmar la revocación de la sesión',
            SNACKBAR_TYPE.error
          );

        }

      }

    } catch (error) {

      this.snackbarService.showMessage(
        'No fue posible confirmar el cierre de sesión en el servidor',
        SNACKBAR_TYPE.error
      );

    } finally {

      this.authService.limpiarSesion();

      await this.router.navigate(['/login']);

    }

  }

}