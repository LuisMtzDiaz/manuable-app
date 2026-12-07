import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { AuthService } from './auth.service';
import { LoginDto } from '../models/auth.model';
import { environment } from '../../../../environments/environment';

describe('AuthService', () => {

  let service: AuthService;
  let httpMock: HttpTestingController;

  const url = `${environment.apiUrl}/auth`;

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
        AuthService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {

    httpMock.verify();
    sessionStorage.removeItem('manuable_session');

  });

  it('debe crear el servicio', () => {

    expect(service).toBeTruthy();

  });

  it('debe iniciar sesion', () => {

    const solicitud = {
      correo: 'admin@ejemplo.com',
      contrasena: 'Prueba123'
    };

    service.login(solicitud).subscribe(resultado => {

      expect(resultado.success).toBe(true);
      expect(resultado.data).toEqual(sesion);

    });

    const req = httpMock.expectOne(`${url}/login`);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(solicitud);

    req.flush({
      success: true,
      message: '',
      data: sesion
    });

  });

  it('debe recibir credenciales invalidas', () => {

    service.login({
      correo: 'admin@ejemplo.com',
      contrasena: 'incorrecta'
    }).subscribe(resultado => {

      expect(resultado.success).toBe(false);
      expect(resultado.data).toBeNull();

    });

    const req = httpMock.expectOne(`${url}/login`);

    req.flush({
      success: false,
      message: 'Correo o contraseña incorrectos',
      data: null
    });

  });

  it('debe guardar la sesion', () => {

    service.guardarSesion(sesion);

    expect(service.usuario()).toEqual(sesion);

    expect(
      JSON.parse(sessionStorage.getItem('manuable_session')!)
    ).toEqual(sesion);

  });

  it('debe obtener el access token', () => {

    service.guardarSesion(sesion);

    expect(service.obtenerAccessToken()).toBe(
      sesion.access_token
    );

  });

  it('debe obtener el refresh token', () => {

    service.guardarSesion(sesion);

    expect(service.obtenerRefreshToken()).toBe(
      sesion.refresh_token
    );

  });

  it('debe detectar una sesion existente', () => {

    service.guardarSesion(sesion);

    expect(service.tieneSesion()).toBe(true);

  });

  it('debe detectar que no existe una sesion', () => {

    expect(service.tieneSesion()).toBe(false);
    expect(service.obtenerAccessToken()).toBeNull();
    expect(service.obtenerRefreshToken()).toBeNull();

  });

  it('debe renovar la sesion', () => {

    const nuevaSesion: LoginDto = {
      ...sesion,
      access_token: 'nuevo-access-token',
      refresh_token: 'nuevo-refresh-token'
    };

    service.refreshToken({
      refresh_token: sesion.refresh_token
    }).subscribe(resultado => {

      expect(resultado.success).toBe(true);
      expect(resultado.data).toEqual(nuevaSesion);

    });

    const req = httpMock.expectOne(`${url}/refresh`);

    expect(req.request.method).toBe('POST');

    expect(req.request.body).toEqual({
      refresh_token: sesion.refresh_token
    });

    req.flush({
      success: true,
      message: '',
      data: nuevaSesion
    });

  });

  it('debe cerrar la sesion en la API', () => {

    service.logout({
      refresh_token: sesion.refresh_token
    }).subscribe(resultado => {

      expect(resultado.success).toBe(true);

    });

    const req = httpMock.expectOne(`${url}/logout`);

    expect(req.request.method).toBe('POST');

    expect(req.request.body).toEqual({
      refresh_token: sesion.refresh_token
    });

    req.flush({
      success: true,
      message: 'Sesion cerrada correctamente',
      data: null
    });

  });

  it('debe limpiar la sesion local', () => {

    service.guardarSesion(sesion);

    service.limpiarSesion();

    expect(service.usuario()).toBeNull();
    expect(service.tieneSesion()).toBe(false);
    expect(service.obtenerAccessToken()).toBeNull();
    expect(service.obtenerRefreshToken()).toBeNull();

    expect(
      sessionStorage.getItem('manuable_session')
    ).toBeNull();

  });

});