import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { HistorialCotizaciones } from './historial-cotizaciones';

describe('HistorialCotizaciones', () => {

  let component: HistorialCotizaciones;
  let fixture: ComponentFixture<HistorialCotizaciones>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [HistorialCotizaciones],
      providers: [
        {
          provide: MatDialogRef,
          useValue: {
            close: () => {}
          }
        },
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            lead: {
              id_lead: 4,
              correo: 'cliente@ejemplo.com',
              nombre: null,
              activo: true,
              fecha_creacion: '2026-12-07T10:00:00',
              total_cotizaciones: 2,
              ultima_cotizacion: '2026-12-07T14:00:00'
            },
            cotizaciones: [
              {
                id_cotizacion: 10,
                codigo_origen: '64000',
                codigo_destino: '06000',
                peso_kg: '2.000',
                distancia_km: '724.308',
                id_zona: 3,
                zona: 'Zona 3',
                fecha_creacion: '2026-12-07T14:00:00',
                opciones: [
                  {
                    id_paqueteria: 2,
                    paqueteria: 'Estafeta',
                    precio_cotizado: '309.74',
                    dias_entrega_min: 5,
                    dias_entrega_max: 7
                  }
                ]
              },
              {
                id_cotizacion: 11,
                codigo_origen: '64000',
                codigo_destino: '06000',
                peso_kg: '1000.000',
                distancia_km: '724.308',
                id_zona: 3,
                zona: 'Zona 3',
                fecha_creacion: '2026-12-07T14:00:00',
                opciones: []
              }
            ]
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(
      HistorialCotizaciones
    );

    component = fixture.componentInstance;

    fixture.detectChanges();

    await fixture.whenStable();

  });

  it('debe mostrar el historial de cotizaciones', () => {

    expect(component).toBeTruthy();

    const contenido = fixture.nativeElement.textContent;

    expect(contenido).toContain('cliente@ejemplo.com');
    expect(contenido).toContain('Cotización #10');
    expect(contenido).toContain('Cotización #11');
    expect(contenido).toContain('Estafeta');
    expect(contenido).toContain('309.74');
    expect(contenido).toContain(
      'Sin opciones de envío disponibles'
    );

  });

});