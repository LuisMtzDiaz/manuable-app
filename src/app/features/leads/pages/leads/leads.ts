import {
  Component,
  inject,
  signal,
  computed,
  ViewChild,
  OnInit,
  AfterViewInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormBuilder } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { lastValueFrom } from 'rxjs';
import { ANGULAR_MAT_IMPORTS } from '../../../../shared/imports/angular-material.imports';
import { LoadingService } from '../../../../shared/services/loading.service';
import { SnackbarService } from '../../../../shared/services/snackbar.service';
import { SNACKBAR_TYPE } from '../../../../core/config/constants.config';
import { LeadsService } from '../../service/leads.service';
import { LeadDto, LeadFilter } from '../../models/leads.model';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { HistorialCotizaciones } from '../../components/historial-cotizaciones/historial-cotizaciones';

@Component({
  selector: 'app-leads',
  templateUrl: './leads.html',
  styleUrls: ['./leads.scss'],
  imports: [
    ...ANGULAR_MAT_IMPORTS,
    CommonModule,
    MatDialogModule
  ]
})
export class Leads implements OnInit, AfterViewInit {

  private fb = inject(FormBuilder);
  private leadsService = inject(LeadsService);
  private snackbarService = inject(SnackbarService);
  private dialog = inject(MatDialog);
  public loadingService = inject(LoadingService);

  leads = signal<LeadDto[]>([]);

  totalLeads = computed(() => this.leads().length);

  totalActivos = computed(() =>
    this.leads().filter(lead => lead.activo).length
  );

  totalCotizaciones = computed(() =>
    this.leads().reduce(
      (total, lead) => total + lead.total_cotizaciones,
      0
    )
  );

  dataSource = new MatTableDataSource<LeadDto>([]);

  displayedColumns: string[] = [
    'correo',
    'nombre',
    'activo',
    'fecha_creacion',
    'total_cotizaciones',
    'ultima_cotizacion',
    'acciones'
  ];

  filtersForm = this.fb.nonNullable.group({
    correo: [''],
    activo: this.fb.nonNullable.control<boolean | ''>('')
  });

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    void this.getLeads();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  async getLeads(filtro?: LeadFilter) {

    this.loadingService.show();

    try {

      const resultado = await lastValueFrom(
        this.leadsService.getLeads(filtro)
      );

      if (!resultado.success || !resultado.data) {

        this.snackbarService.showMessage(
          resultado.message,
          SNACKBAR_TYPE.error
        );

        return;

      }

      this.leads.set(resultado.data);
      this.dataSource.data = resultado.data;

      this.dataSource.paginator?.firstPage();

    } catch (error) {

      this.snackbarService.showMessage(
        'Error al consultar los leads',
        SNACKBAR_TYPE.error
      );

    } finally {

      this.loadingService.hide();

    }

  }

  async applyFilter() {

    const correo = this.filtersForm.controls.correo.value.trim();
    const activo = this.filtersForm.controls.activo.value;

    const filtro: LeadFilter = {
      correo: correo || undefined,
      activo: activo === '' ? undefined : activo
    };

    await this.getLeads(filtro);

  }

  async clearAllFilter() {

    this.filtersForm.reset({
      correo: '',
      activo: ''
    });

    await this.getLeads();

  }



  async verCotizaciones(lead: LeadDto) {

    this.loadingService.show();

    try {

      const resultado = await lastValueFrom(
        this.leadsService.getCotizacionesPorLead(
          lead.id_lead
        )
      );

      if (!resultado.success || !resultado.data) {

        this.snackbarService.showMessage(
          resultado.message,
          SNACKBAR_TYPE.error
        );

        return;

      }

      this.dialog.open(HistorialCotizaciones, {
        width: '800px',
        maxWidth: '95vw',
        maxHeight: '90vh',
        data: {
          lead: lead,
          cotizaciones: resultado.data
        }
      });

    } catch (error) {

      this.snackbarService.showMessage(
        'Error al consultar las cotizaciones',
        SNACKBAR_TYPE.error
      );

    } finally {

      this.loadingService.hide();

    }

  }

}