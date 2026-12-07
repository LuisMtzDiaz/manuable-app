import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpErrorResponse
} from '@angular/common/http';

import { Router } from '@angular/router';

import {
  catchError,
  switchMap,
  throwError,
  Observable,
  shareReplay,
  finalize,
  map
} from 'rxjs';

import { AuthService } from '../../features/auth/service/auth.service';
import { environment } from '../../../environments/environment';

let renovacion$: Observable<string> | null = null;

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const esApi = req.url.startsWith(
    `${environment.apiUrl}/`
  );

  if (!esApi) {
    return next(req);
  }

  const ruta = req.url.substring(environment.apiUrl.length);

  const esPublica =
    ruta === '/auth/login' ||
    ruta === '/auth/refresh' ||
    ruta === '/auth/logout' ||
    ruta === '/cotizaciones';

  if (esPublica) {
    return next(req);
  }

  const accessToken = authService.obtenerAccessToken();

  const solicitud = accessToken
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${accessToken}`
        }
      })
    : req;

  return next(solicitud).pipe(

    catchError((error: HttpErrorResponse) => {

      if (error.status !== 401) {
        return throwError(() => error);
      }

      const refreshToken = authService.obtenerRefreshToken();

      if (!refreshToken) {

        authService.limpiarSesion();
        void router.navigate(['/login']);

        return throwError(() => error);

      }

      const tokenActual = authService.obtenerAccessToken();

      if (tokenActual && tokenActual !== accessToken) {

        return next(req.clone({
          setHeaders: {
            Authorization: `Bearer ${tokenActual}`
          }
        }));

      }

      if (!renovacion$) {

        renovacion$ = authService.refreshToken({
          refresh_token: refreshToken
        }).pipe(

          map(resultado => {

            if (!resultado.success || !resultado.data) {
              throw new Error('No fue posible renovar la sesión');
            }

            authService.guardarSesion(resultado.data);

            return resultado.data.access_token;

          }),

          catchError(errorRefresh => {

            authService.limpiarSesion();
            void router.navigate(['/login']);

            return throwError(() => errorRefresh);

          }),

          finalize(() => {
            renovacion$ = null;
          }),

          shareReplay(1)

        );

      }

      return renovacion$.pipe(

        switchMap(nuevoToken => {

          return next(req.clone({
            setHeaders: {
              Authorization: `Bearer ${nuevoToken}`
            }
          }));

        })

      );

    })

  );

};