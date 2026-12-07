import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  MAT_DIALOG_DATA,
  MatDialogModule
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';

import { LeadDto } from '../../models/leads.model';
import { CotizacionHistorialDto } from '../../../cotizaciones/models/cotizaciones.model';

interface HistorialCotizacionesData {
  lead: LeadDto;
  cotizaciones: CotizacionHistorialDto[];
}

@Component({
  selector: 'app-historial-cotizaciones',
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './historial-cotizaciones.html',
  styleUrl: './historial-cotizaciones.scss'
})
export class HistorialCotizaciones {

  public data = inject<HistorialCotizacionesData>(
    MAT_DIALOG_DATA
  );

}