import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { VendaDto } from './dtos/venda.dto';
import { GetVendaByIntervalService } from './usercases/get-vendas.service';

@Injectable({ providedIn: 'root' })
export class VendaService {
  $venda: BehaviorSubject<VendaDto[] | []> =
    new BehaviorSubject<VendaDto[] | []>([]);
  constructor(
    private readonly getVendaByIntervalService: GetVendaByIntervalService
  ) {}

  getVendasByInterval(dtInit: string, dtFim: string) {
    return this.getVendaByIntervalService.execute(dtInit, dtFim).pipe(
      map((data) => {
        this.$venda.next(data.items);
        return data.items as unknown as VendaDto[];
      })
    );
  }
  async downloadVendas(dtInit: string, dtFim: string) {
    return await this.getVendaByIntervalService.download(dtInit, dtFim);
  }
  async downloadItems(dtInit: string, dtFim: string) {
    return await this.getVendaByIntervalService.downloadItems(dtInit, dtFim);
  }
  async downloadPagamentos(dtInit: string, dtFim: string) {
    return await this.getVendaByIntervalService.downloadPagamentos(dtInit, dtFim);
  }
}
