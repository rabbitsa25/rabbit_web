import { Component, OnDestroy, OnInit } from '@angular/core';
import _ from 'lodash-es';
import { Subscription } from 'rxjs';
import { ConfigService } from './../config/config.service';
import { IConfig } from './../config/interfaces/i-config';
import { IResume } from './../config/interfaces/i-resume';
import { ResumeService } from './../config/resume.service';
import { VendaDto } from './dtos/venda.dto';
import { VendaService } from './venda.service';
import { VendaItemDto } from './dtos/venda-item.dto';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit, OnDestroy {
  toastShow: boolean = false;
  title = 'SMART RABBIT';
  paginaAtual = 1;
  itensPorPagina = 50;
  totalPaginas = 1;
  paginas: number[] = [];
  vendas: VendaDto[] = [];
  totalPrecoTotal: number = 0;
  itensDasVendas: VendaItemDto[] = [];
  dtInit: string = new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];
  dtFim: string = new Date().toISOString().split('T')[0];
  config: IConfig | null;
  resumes: IResume[] = [];
  subs: Subscription[] = [];

  constructor(
    private readonly configService: ConfigService,
    private readonly resumeService: ResumeService,
    private readonly vendaService: VendaService
  ) {
    this.config = null;
  }

  ngOnDestroy(): void {
    for (const sub of this.subs) {
      sub.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.subs.push(
      this.configService.config.subscribe({
        next: (data) => {
          this.config = data;
        },
      })
    );
    this.subs.push(
      this.resumeService.resumes.subscribe({
        next: (data) => {
          this.resumes = data;
        },
      })
    );
    this.resumeService.load();
  }

  toogleToast() {
    this.resumeService.load();
  }

  public get totalS() {
    return _.sumBy(this.resumes, (x: any) => x.amountS);
  }
  get totalN() {
    return _.sumBy(this.resumes, (x: any) => x.amountN);
  }
  get percentS() {
    let total = this.totalS + this.totalN;
    let totalS = this.totalS;
    if (total == 0) {
      return 0;
    }
    if (totalS == 0) {
      return 0;
    }
    return Math.round((totalS / total) * 100 * 100) / 100;
  }
  get percentN() {
    let total = this.totalS + this.totalN;
    let totalN = this.totalN;
    if (total == 0) {
      return 0;
    }
    if (totalN == 0) {
      return 0;
    }
    return Math.round((totalN / total) * 100 * 100) / 100;
  }

  gerarRelatorio(params: any): void {
    console.log('Params:', params);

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

  processarRelatorio(): void {
    this.vendas.forEach((venda) => {
      console.log('Venda:', venda);
      venda.itens.forEach((item) => {
        console.log('Item:', item);
      });
      venda.pagamentos.forEach((pagamento) => {
        console.log('Pagamento:', pagamento);
      });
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
    this.totalPaginas = Math.ceil(this.itensDasVendas.length / this.itensPorPagina);
    this.paginas = Array(this.totalPaginas).fill(0).map((x, i) => i + 1);
    return its;
  }
  irParaPagina(pagina: number) {
    if (pagina > 0 && pagina <= this.totalPaginas) {
      this.paginaAtual = pagina;
      // this.gerarRelatorio(); // Call the gerarRelatorio() method when navigating to a new page
    }
  }
}
