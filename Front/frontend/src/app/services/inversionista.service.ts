import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class InversionistaService {
  private api = 'http://localhost:3000/inversionista';

  constructor(private http: HttpClient) {}

  private headers() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      }),
    };
  }

  listar() {
    return this.http.get<any[]>(this.api, this.headers());
  }

  crear(data: any) {
    return this.http.post(this.api, data, this.headers());
  }
}
