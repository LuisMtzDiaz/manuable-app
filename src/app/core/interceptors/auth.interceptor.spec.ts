import { TestBed } from '@angular/core/testing';

import {
  HttpClient,
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';

import { authInterceptor } from './auth.interceptor';
import { AuthService } from '../../features/auth/service/auth.service';
import { LoginDto } from '../../features/auth/models/auth.model';
import { environment } from '../../../environments/environment';

describe('authInterceptor', () => {

  let http: HttpClient;
  let httpMock: HttpTestingController;
  let authService: AuthService;
  let router: Router;

  const url = environment.apiUrl;

  const sesion: LoginDto = {
    id_usuario: 1,
    nombre: 'Administrador',
    correo: 'admin@ejemplo.com',
    id_rol: 1,
    rol: 'Administrador',
    access_token: 'access-token-prueba',
    refresh_token: 'refresh-token-prueba',
    token_type: 'bearer',
    expires_in: 3600
  };

  beforeEach(() => {

    sessionStorage.removeItem('manuable_session');

    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(
          withInterceptors([authInterceptor])
        ),
        provideHttpClientTesting()
      ]
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);

  });

  afterEach(() => {

    httpMock.verify();
    sessionStorage.removeItem('manuable_session');
    vi.restoreAllMocks();

  });

  it('debe agregar el token a una ruta protegida', () => {

    authService.guardarSesion(sesion);

    http.get(`${url}/leads`).subscribe();

    const req = httpMock.expectOne(`${url}/leads`);

    expect(
      req.request.headers.get('Authorization')
    ).toBe(`Bearer ${sesion.access_token}`);

    req.flush([]);

  });

  it('no debe agregar el token a una ruta publica', () => {

    authService.guardarSesion(sesion);

    http.post(`${url}/cotizaciones`, {}).subscribe();

    const req = httpMock.expectOne(`${url}/cotizaciones`);

    expect(
      req.request.headers.has('Authorization')
    ).toBe(false);

    req.flush({});

  });

  it('no debe enviar el token a servicios externos', () => {

    authService.guardarSesion(sesion);

    const urlExterna = 'https://example.com/datos';

    http.get(urlExterna).subscribe();

    const req = httpMock.expectOne(urlExterna);

    expect(
      req.request.headers.has('Authorization')
    ).toBe(false);

    req.flush({});

  });

  it('debe renovar el token ante un error 401', () => {

    authService.guardarSesion(sesion);

    const nuevaSesion: LoginDto = {
      ...sesion,
      access_token: 'nuevo-access-token',
      refresh_token: 'nuevo-refresh-token'
    };

    http.get(`${url}/leads`).subscribe(resultado => {

      expect(resultado).toEqual([]);

    });

    const req = httpMock.expectOne(`${url}/leads`);

    req.flush(
      { detail: 'Token expirado' },
      {
        status: 401,
        statusText: 'Unauthorized'
      }
    );

    const refresh = httpMock.expectOne(
      `${url}/auth/refresh`
    );

    expect(refresh.request.method).toBe('POST');

    expect(refresh.request.body).toEqual({
      refresh_token: sesion.refresh_token
    });

    refresh.flush({
      success: true,
      message: '',
      data: nuevaSesion
    });

    const reintento = httpMock.expectOne(`${url}/leads`);

    expect(
      reintento.request.headers.get('Authorization')
    ).toBe(`Bearer ${nuevaSesion.access_token}`);

    reintento.flush([]);

    expect(authService.usuario()).toEqual(nuevaSesion);

  });

  it('debe limpiar la sesion si falla la renovacion', () => {

    authService.guardarSesion(sesion);

    const navegar = vi.spyOn(router, 'navigate')
      .mockResolvedValue(true);

    let errorRecibido = false;

    http.get(`${url}/leads`).subscribe({
      error: () => {
        errorRecibido = true;
      }
    });

    const req = httpMock.expectOne(`${url}/leads`);

    req.flush(
      {},
      {
        status: 401,
        statusText: 'Unauthorized'
      }
    );

    const refresh = httpMock.expectOne(
      `${url}/auth/refresh`
    );

    refresh.flush({
      success: false,
      message: 'Sesion expirada',
      data: null
    });

    expect(errorRecibido).toBe(true);
    expect(authService.tieneSesion()).toBe(false);
    expect(navegar).toHaveBeenCalledWith(['/login']);

  });

  it('no debe renovar el token ante un error 500', () => {

    authService.guardarSesion(sesion);

    let status: number | undefined;

    http.get(`${url}/leads`).subscribe({
      error: error => {
        status = error.status;
      }
    });

    const req = httpMock.expectOne(`${url}/leads`);

    req.flush(
      {},
      {
        status: 500,
        statusText: 'Internal Server Error'
      }
    );

    httpMock.expectNone(`${url}/auth/refresh`);

    expect(status).toBe(500);
    expect(authService.tieneSesion()).toBe(true);

  });

});