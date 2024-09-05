import { Component, OnDestroy, OnInit } from '@angular/core';
import _ from 'lodash-es';
import { Subscription } from 'rxjs';
import { VendaDto } from '../dtos/venda.dto';
import { VendaItemDto } from '../dtos/venda-item.dto';
import { VendaService } from '../venda.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-relatorio-venda',
  templateUrl: './relatorio-vendas.component.html',
  styleUrls: ['./relatorio-vendas.component.scss'],
})
export class RelatorioVendasComponent implements OnInit, OnDestroy {
  vendas: VendaDto[] = [];
  totalPrecoTotal: number = 0;
  itensDasVendas: VendaItemDto[] = [];
  dtInit: string = new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];
  dtFim: string = new Date().toISOString().split('T')[0];

  subs: Subscription[] = [];
  page: number = 0;
  pageSize: number = 25;
  tipoOperacao = 'TODAS';

  constructor(private readonly vendaService: VendaService) {}

  ngOnDestroy(): void {
    for (const sub of this.subs) {
      sub.unsubscribe();
    }
  }

  ngOnInit(): void {
    console.log('Init');
  }

  gerarRelatorio(params: any): void {
    this.vendaService.getVendasByInterval(this.dtInit, this.dtFim).subscribe({
      next: (data) => {
        this.vendas = data;
        this.itensDasVendas = this.allItems(this.vendas);
      },
      error: (error) => {
        console.error('Erro ao buscar as vendas', error);
      },
    });
  }
  allItems(vendas: VendaDto[]): VendaItemDto[] {
    let its: VendaItemDto[] = [];
    console.log('Vendas:', vendas);
    for (const venda of vendas) {
      its = [...its, ...venda.itens];
    }
    this.totalPrecoTotal = _.sumBy(its, (x) => x.precoTotal);
    this.itensDasVendas = its;
    return its;
  }
  setOperacao(tipo: string) {
    this.tipoOperacao = tipo;
  }
  async downloadVendas() {
    try {
      await this.vendaService.downloadVendas(this.dtInit, this.dtFim);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Erro',
        text: (error as any).message,
        showConfirmButton: true,
      });
    }
  }
  async downloadItemsVendas() {
    try {
      await this.vendaService.downloadItems(this.dtInit, this.dtFim);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Erro',
        text: (error as any).message,
        showConfirmButton: true,
      });
    }
  }
  async downloadPagamentos() {
    try {
      await this.vendaService.downloadPagamentos(this.dtInit, this.dtFim);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Erro',
        text: (error as any).message,
        showConfirmButton: true,
      });
    }
  }
}
