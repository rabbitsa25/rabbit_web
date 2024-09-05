import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelopeArray } from '@cecon-pub/envelope';
import { VendaDto } from '../dtos/venda.dto';
import { environment } from './../../../environments/environment';
import { lastValueFrom } from 'rxjs';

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
  async download(dtInit: string, dtFim: string) {
    const response = await lastValueFrom(
      this.httpClient.get(
        `${this.apiUrl}/vendas/excel/get-vendas-by-interval`,
        {
          params: {
            dtInit: dtInit,
            dtFim: dtFim,
          },
          responseType: 'blob', // Define a resposta como Blob
        }
      )
    );

    const url = window.URL.createObjectURL(response);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio-vendas.xlsx'; // Nome do arquivo para download
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }
  async downloadItems(dtInit: string, dtFim: string) {
    const response = await lastValueFrom(
      this.httpClient.get(
        `${this.apiUrl}/vendas/excel/get-items-by-interval`,
        {
          params: {
            dtInit: dtInit,
            dtFim: dtFim,
          },
          responseType: 'blob', // Define a resposta como Blob
        }
      )
    );

    const url = window.URL.createObjectURL(response);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio-itens-vendas.xlsx'; // Nome do arquivo para download
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }
  async downloadPagamentos(dtInit: string, dtFim: string) {
    const response = await lastValueFrom(
      this.httpClient.get(
        `${this.apiUrl}/vendas/excel/get-payments-by-interval`,
        {
          params: {
            dtInit: dtInit,
            dtFim: dtFim,
          },
          responseType: 'blob', // Define a resposta como Blob
        }
      )
    );

    const url = window.URL.createObjectURL(response);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'relatorio-pagamentos-vendas.xlsx'; // Nome do arquivo para download
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }
}
