import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  public get<T>(section: string, filter?: object) {

    let params = new HttpParams();

    if (filter) {
      Object.entries(filter).forEach(([key, value]) => {

        if (value !== undefined && value !== null && value !== '') {
          params = params.set(key, String(value));
        }

      });
    }

    return this.http.get<T>(`${this.apiUrl}${section}`, { params });
  }

  public post<T>(section: string, data: unknown) {
    return this.http.post<T>(`${this.apiUrl}${section}`, data);
  }

  public put<T>(section: string, data: unknown) {
    return this.http.put<T>(`${this.apiUrl}${section}`, data);
  }

  public delete<T>(section: string) {
    return this.http.delete<T>(`${this.apiUrl}${section}`);
  }

}