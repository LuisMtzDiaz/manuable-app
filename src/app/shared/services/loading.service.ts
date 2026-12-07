import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  private readonly isLoading = signal<boolean>(false);

  public readonly loading = this.isLoading.asReadonly();

  public show(): void {
    this.isLoading.set(true);
  }

  public hide(): void {
    this.isLoading.set(false);
  }

}

