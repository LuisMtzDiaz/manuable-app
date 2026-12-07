import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';

describe('App', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

  });

  it('debe crear la aplicacion', () => {

    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();

  });

  it('debe mostrar la marca Manuable', async () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    await fixture.whenStable();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.textContent?.toLowerCase()).toContain('manuable');

  });

});