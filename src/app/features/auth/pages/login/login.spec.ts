import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Login } from './login';

describe('Login', () => {

  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;

    fixture.detectChanges();

    await fixture.whenStable();

  });

  it('debe crear el componente', () => {

    expect(component).toBeTruthy();

  });

  it('debe mostrar el campo de correo', () => {

    const elemento = fixture.nativeElement as HTMLElement;

    expect(
      elemento.querySelector('input[type="email"]')
    ).not.toBeNull();

  });

  it('debe mostrar el campo de contrasena', () => {

    const elemento = fixture.nativeElement as HTMLElement;

    expect(
      elemento.querySelector('input[type="password"]')
    ).not.toBeNull();

  });

});