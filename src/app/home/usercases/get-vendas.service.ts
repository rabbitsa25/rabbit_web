import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelopeArray } from '@cecon-pub/envelope';
import { VendaDto } from '../dtos/venda.dto';
import { environment } from './../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GetVendaByIntervalService {
  private apiUrl = `${environment.apiBaseUrl ?? window.location.origin}`; // URL base da API
  constructor(private readonly httpClient: HttpClient) {}
  execute(dtInit: string, dtFim: string) {
    return this.httpClient.get<IEnvelopeArray<VendaDto>>(
      `${this.apiUrl}/vendas/get-vendas-by-interval`,
      {
        params: {
          dtInit: dtInit,
          dtFim: dtFim,
        },
      }
    );
  }
}
