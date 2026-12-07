import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Execution } from '../../../shared/models/execution.model';

import {
  CotizacionDao,
  CotizacionDto
} from '../models/cotizaciones.model';

@Injectable({
  providedIn: 'root'
})
export class CotizacionesService {

  private apiService = inject(ApiService);
  private readonly section = '/cotizaciones';

  public postCotizacion(cotizacion: CotizacionDao) {

    return this.apiService.post<Execution<CotizacionDto>>(
      this.section,
      cotizacion
    );

  }

}