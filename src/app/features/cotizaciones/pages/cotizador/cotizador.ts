import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { lastValueFrom } from 'rxjs';

import { ANGULAR_MAT_IMPORTS } from '../../../../shared/imports/angular-material.imports';
import { LoadingService } from '../../../../shared/services/loading.service';
import { SnackbarService } from '../../../../shared/services/snackbar.service';
import { SNACKBAR_TYPE } from '../../../../core/config/constants.config';

import { CotizacionesService } from '../../service/cotizaciones.service';
import { CotizacionDao, CotizacionDto } from '../../models/cotizaciones.model';

@Component({
  selector: 'app-cotizador',
  templateUrl: './cotizador.html',
  styleUrls: ['./cotizador.scss'],
  imports: [
    ...ANGULAR_MAT_IMPORTS
  ]
})
export class Cotizador {

  private fb = inject(FormBuilder);
  private cotizacionesService = inject(CotizacionesService);
  private snackbarService = inject(SnackbarService);

  public loadingService = inject(LoadingService);

  cotizacion = signal<CotizacionDto | null>(null);
  mensaje = signal<string>('');

  cotizacionForm = this.fb.nonNullable.group({

    codigo_origen: ['', [
      Validators.required,
      Validators.pattern(/^[0-9]{5}$/)
    ]],

    codigo_destino: ['', [
      Validators.required,
      Validators.pattern(/^[0-9]{5}$/)
    ]],

    peso_kg: [0, [
      Validators.required,
      Validators.min(0.001),
      Validators.max(9999999.999),
      Validators.pattern(/^\d+(\.\d{1,3})?$/)
    ]],

    correo: ['', [
      Validators.required,
      Validators.email,
      Validators.maxLength(255)
    ]]

  });

  async postCotizacion() {

    if (this.loadingService.loading()) {
      return;
    }

    this.cotizacionForm.patchValue({
      codigo_origen: this.cotizacionForm.controls.codigo_origen.value.trim(),
      codigo_destino: this.cotizacionForm.controls.codigo_destino.value.trim(),
      correo: this.cotizacionForm.controls.correo.value.trim().toLowerCase()
    });

    if (this.cotizacionForm.invalid) {

      this.cotizacionForm.markAllAsTouched();

      this.snackbarService.showMessage(
        'Verifica los datos del formulario',
        SNACKBAR_TYPE.warning
      );

      return;
    }

    this.loadingService.show();

    this.cotizacion.set(null);
    this.mensaje.set('');

    try {

      const solicitud: CotizacionDao =
        this.cotizacionForm.getRawValue();

      const resultado = await lastValueFrom(
        this.cotizacionesService.postCotizacion(solicitud)
      );

      if (!resultado.success || !resultado.data) {

        this.snackbarService.showMessage(
          resultado.message || 'No fue posible realizar la cotización',
          SNACKBAR_TYPE.error
        );

        return;
      }

      this.cotizacion.set(resultado.data);
      this.mensaje.set(resultado.message);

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