import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelope } from '@cecon-pub/envelope';
import { Observable } from 'rxjs';
import { environment } from './../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CnpjService {
  private apiUrl = `${environment.apiBaseUrl ?? window.location.origin}`; // URL base da API
  constructor(private readonly httpClient: HttpClient,) {}

  consultarCNPJ(cnpj: string): Observable<any> {
    return this.httpClient.get<IEnvelope<any>>(`${this.apiUrl}/config/cnpj/${cnpj}`).pipe(map((response) => response.item));
  }
}
