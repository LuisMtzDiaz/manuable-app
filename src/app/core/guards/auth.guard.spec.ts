import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  provideRouter
} from '@angular/router';

import { authGuard } from './auth.guard';
import { AuthService } from '../../features/auth/service/auth.service';

describe('authGuard', () => {

  let tieneSesion: boolean;
  let router: Router;

  beforeEach(() => {

    tieneSesion = false;

    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            tieneSesion: () => tieneSesion
          }
        }
      ]
    });

    router = TestBed.inject(Router);

  });

  function ejecutarGuard() {

    return TestBed.runInInjectionContext(() =>
      authGuard(
        {} as ActivatedRouteSnapshot,
        {} as RouterStateSnapshot
      )
    );

  }

  it('debe permitir el acceso cuando existe una sesion', () => {

    tieneSesion = true;

    const resultado = ejecutarGuard();

    expect(resultado).toBe(true);

  });

  it('debe redirigir al login cuando no existe una sesion', () => {

    tieneSesion = false;

    const resultado = ejecutarGuard();

    expect(resultado).toEqual(
      router.createUrlTree(['/login'])
    );

  });

});