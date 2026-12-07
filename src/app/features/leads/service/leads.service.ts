import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Execution } from '../../../shared/models/execution.model';
import { LeadDto, LeadFilter } from '../models/leads.model';
import { CotizacionHistorialDto } from '../../cotizaciones/models/cotizaciones.model';

@Injectable({
  providedIn: 'root'
})
export class LeadsService {

  private apiService = inject(ApiService);
  private readonly section = '/leads';

  public getLeads(filtro?: LeadFilter) {

    return this.apiService.get<Execution<LeadDto[]>>(
      this.section,
      filtro
    );

  }

  public getCotizacionesPorLead(id_lead: number) {

    return this.apiService.get<Execution<CotizacionHistorialDto[]>>(
        `${this.section}/${id_lead}/cotizaciones`
    );

  }

}