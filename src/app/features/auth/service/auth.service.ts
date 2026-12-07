import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Execution } from '../../../shared/models/execution.model';

import {
  LoginDao,
  LoginDto,
  RefreshTokenDao,
  LogoutDao
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiService = inject(ApiService);
  private readonly section = '/auth';
  private readonly sessionKey = 'manuable_session';

  private readonly session = signal<LoginDto | null>(
    this.obtenerSesionGuardada()
  );

  public readonly usuario = this.session.asReadonly();

  public login(solicitud: LoginDao) {

    return this.apiService.post<Execution<LoginDto>>(
      `${this.section}/login`,
      solicitud
    );

  }

  public refreshToken(solicitud: RefreshTokenDao) {

    return this.apiService.post<Execution<LoginDto>>(
      `${this.section}/refresh`,
      solicitud
    );

  }

  public logout(solicitud: LogoutDao) {

    return this.apiService.post<Execution>(
      `${this.section}/logout`,
      solicitud
    );

  }

  public guardarSesion(sesion: LoginDto): void {

    sessionStorage.setItem(
      this.sessionKey,
      JSON.stringify(sesion)
    );

    this.session.set(sesion);

  }

  private obtenerSesionGuardada(): LoginDto | null {

    try {

      const sesion = sessionStorage.getItem(this.sessionKey);

      return sesion ? JSON.parse(sesion) : null;

    } catch {

      return null;

    }

  }

  public obtenerAccessToken(): string | null {

    return this.session()?.access_token ?? null;

  }

  public obtenerRefreshToken(): string | null {

    return this.session()?.refresh_token ?? null;

  }

  public tieneSesion(): boolean {

    return !!this.obtenerAccessToken();

  }

  public limpiarSesion(): void {

    sessionStorage.removeItem(this.sessionKey);

    this.session.set(null);

  }

}