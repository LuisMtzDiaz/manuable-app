import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { LeadsService } from './leads.service';

describe('LeadsService', () => {

  let service: LeadsService;
  let httpMock: HttpTestingController;

  const url = 'http://localhost:8000/api/v1/leads';

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        LeadsService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(LeadsService);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {

    httpMock.verify();

  });

  it('debe crear el servicio', () => {

    expect(service).toBeTruthy();

  });

  it('debe consultar los leads registrados', () => {

    service.getLeads().subscribe(resultado => {

      expect(resultado.success).toBe(true);
      expect(resultado.data?.length).toBe(1);
      expect(resultado.data?.[0].correo).toBe(
        'cliente@ejemplo.com'
      );

    });

    const req = httpMock.expectOne(url);

    expect(req.request.method).toBe('GET');

    req.flush({
      success: true,
      message: '',
      data: [
        {
          id_lead: 1,
          correo: 'cliente@ejemplo.com',
          nombre: null,
          activo: true,
          fecha_creacion: '2026-12-07T10:00:00',
          total_cotizaciones: 2,
          ultima_cotizacion: '2026-12-07T12:00:00'
        }
      ]
    });

  });

  it('debe filtrar los leads por correo', () => {

    service.getLeads({
      correo: 'cliente'
    }).subscribe();

    const req = httpMock.expectOne(
      request => request.url === url
    );

    expect(req.request.method).toBe('GET');

    expect(req.request.params.get('correo')).toBe(
      'cliente'
    );

    req.flush({
      success: true,
      message: '',
      data: []
    });

  });

  it('debe filtrar los leads inactivos', () => {

    service.getLeads({
      activo: false
    }).subscribe();

    const req = httpMock.expectOne(
      request => request.url === url
    );

    expect(req.request.params.get('activo')).toBe('false');

    req.flush({
      success: true,
      message: '',
      data: []
    });

  });

  it('debe recibir una lista vacia', () => {

    service.getLeads().subscribe(resultado => {

      expect(resultado.success).toBe(true);
      expect(resultado.data).toEqual([]);

    });

    const req = httpMock.expectOne(url);

    req.flush({
      success: true,
      message: '',
      data: []
    });

  });

  it('debe recibir un error de autenticacion', () => {

    let status: number | undefined;

    service.getLeads().subscribe({
      next: () => {
        throw new Error('Se esperaba un error HTTP');
      },
      error: error => {
        status = error.status;
      }
    });

    const req = httpMock.expectOne(url);

    req.flush(
      { detail: 'Sesion no valida' },
      {
        status: 401,
        statusText: 'Unauthorized'
      }
    );

    expect(status).toBe(401);

  });


  it('debe consultar las cotizaciones de un lead', () => {

    service.getCotizacionesPorLead(4).subscribe(resultado => {

        expect(resultado.success).toBe(true);
        expect(resultado.data?.length).toBe(1);

        expect(resultado.data?.[0].id_cotizacion).toBe(10);

        expect(
        resultado.data?.[0].opciones[0].paqueteria
        ).toBe('Estafeta');

        expect(
        resultado.data?.[0].opciones[0].precio_cotizado
        ).toBe('309.74');

    });

    const req = httpMock.expectOne(
        `${url}/4/cotizaciones`
    );

    expect(req.request.method).toBe('GET');

    req.flush({
        success: true,
        message: '',
        data: [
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
        }
        ]
    });

    });


    it('debe recibir un historial vacio', () => {

    service.getCotizacionesPorLead(4).subscribe(resultado => {

        expect(resultado.success).toBe(true);
        expect(resultado.data).toEqual([]);

    });

    const req = httpMock.expectOne(
        `${url}/4/cotizaciones`
    );

    req.flush({
        success: true,
        message: '',
        data: []
    });

    });


    it('debe recibir un error al consultar el historial', () => {

    let status: number | undefined;

    service.getCotizacionesPorLead(4).subscribe({
        next: () => {
        throw new Error('Se esperaba un error HTTP');
        },
        error: error => {
        status = error.status;
        }
    });

    const req = httpMock.expectOne(
        `${url}/4/cotizaciones`
    );

    req.flush(
        { detail: 'Sesion no valida' },
        {
        status: 401,
        statusText: 'Unauthorized'
        }
    );

    expect(status).toBe(401);

    });

});