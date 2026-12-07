import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { lastValueFrom } from 'rxjs';

import { ANGULAR_MAT_IMPORTS } from '../../../../shared/imports/angular-material.imports';
import { LoadingService } from '../../../../shared/services/loading.service';
import { SnackbarService } from '../../../../shared/services/snackbar.service';
import { SNACKBAR_TYPE } from '../../../../core/config/constants.config';

import { AuthService } from '../../service/auth.service';
import { LoginDao } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  imports: [
    ...ANGULAR_MAT_IMPORTS,
    RouterLink
  ]
})
export class Login {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);
  private snackbarService = inject(SnackbarService);

  public loadingService = inject(LoadingService);

  ocultarContrasena = signal<boolean>(true);

  loginForm = this.fb.nonNullable.group({
    correo: ['', [
      Validators.required,
      Validators.email
    ]],
    contrasena: ['', [
      Validators.required
    ]]
  });

  async login() {

    if (this.loadingService.loading()) {
      return;
    }

    this.loginForm.controls.correo.setValue(
      this.loginForm.controls.correo.value.trim().toLowerCase()
    );

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loadingService.show();

    try {

      const solicitud: LoginDao = this.loginForm.getRawValue();

      const resultado = await lastValueFrom(
        this.authService.login(solicitud)
      );

      if (!resultado.success || !resultado.data) {

        this.snackbarService.showMessage(
          resultado.message,
          SNACKBAR_TYPE.error
        );

        return;
      }

      this.authService.guardarSesion(resultado.data);

      this.snackbarService.showMessage(
        'Sesión iniciada correctamente',
        SNACKBAR_TYPE.success
      );

      await this.router.navigate(['/admin/leads']);

    } catch (error) {

      this.snackbarService.showMessage(
        'Error al conectar con el servidor',
        SNACKBAR_TYPE.error
      );

    } finally {

      this.loadingService.hide();

    }

  }

}