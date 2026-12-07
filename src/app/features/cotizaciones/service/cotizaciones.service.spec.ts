import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { CotizacionesService } from './cotizaciones.service';
import { CotizacionDao } from '../models/cotizaciones.model';

describe('CotizacionesService', () => {

  let service: CotizacionesService;
  let httpMock: HttpTestingController;

  const url = 'http://localhost:8000/api/v1/cotizaciones';

  const solicitud: CotizacionDao = {
    codigo_origen: '64000',
    codigo_destino: '06000',
    peso_kg: 2,
    correo: 'cliente@ejemplo.com'
  };

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        CotizacionesService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(CotizacionesService);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {

    httpMock.verify();

  });

  it('debe crear el servicio', () => {

    expect(service).toBeTruthy();

  });

  it('debe enviar correctamente la solicitud de cotizacion', () => {

    service.postCotizacion(solicitud).subscribe();

    const req = httpMock.expectOne(url);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(solicitud);

    req.flush({
      success: true,
      message: 'Cotizacion registrada correctamente',
      data: null
    });

  });

  it('debe recibir una cotizacion con tarifas disponibles', () => {

    const respuesta = {
      success: true,
      message: 'Cotizacion registrada correctamente',
      data: {
        id_cotizacion: 1,
        codigo_origen: '64000',
        codigo_destino: '06000',
        peso_kg: '2.000',
        distancia_km: '724.308',
        id_zona: 3,
        zona: 'Zona 3',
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
    };

    service.postCotizacion(solicitud).subscribe(resultado => {

      expect(resultado.success).toBe(true);
      expect(resultado.data?.opciones.length).toBe(1);
      expect(resultado.data?.zona).toBe('Zona 3');
      expect(resultado.data?.opciones[0].paqueteria).toBe('Estafeta');

    });

    const req = httpMock.expectOne(url);

    req.flush(respuesta);

  });

  it('debe recibir una cotizacion sin tarifas disponibles', () => {

    service.postCotizacion({
      ...solicitud,
      peso_kg: 1000
    }).subscribe(resultado => {

      expect(resultado.success).toBe(true);
      expect(resultado.data?.opciones).toEqual([]);

    });

    const req = httpMock.expectOne(url);

    req.flush({
      success: true,
      message: 'No hay opciones de envio disponibles',
      data: {
        id_cotizacion: 2,
        codigo_origen: '64000',
        codigo_destino: '06000',
        peso_kg: '1000.000',
        distancia_km: '724.308',
        id_zona: 3,
        zona: 'Zona 3',
        opciones: []
      }
    });

  });

  it('debe recibir una respuesta de validacion incorrecta', () => {

    service.postCotizacion({
      ...solicitud,
      peso_kg: 0
    }).subscribe(resultado => {

      expect(resultado.success).toBe(false);
      expect(resultado.data).toBeNull();
      expect(resultado.message).toBeTruthy();

    });

    const req = httpMock.expectOne(url);

    req.flush({
      success: false,
      message: 'El peso debe ser mayor a cero',
      data: null
    });

  });

  it('debe manejar un error HTTP del servidor', () => {

    let status: number | undefined;

    service.postCotizacion(solicitud).subscribe({
      next: () => {
        throw new Error('Se esperaba un error HTTP');
      },
      error: error => {
        status = error.status;
      }
    });

    const req = httpMock.expectOne(url);

    req.flush(
      { detail: 'Error interno del servidor' },
      {
        status: 500,
        statusText: 'Internal Server Error'
      }
    );

    expect(status).toBe(500);

  });

});