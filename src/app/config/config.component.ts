import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs/internal/Subscription';
import { ConfigService } from './config.service';
import { SetConfigService } from './usercases/set-config.service';
import Swal from 'sweetalert2';
import { CnpjService } from './usercases/cnpj.service';

@Component({
  selector: 'app-config',
  templateUrl: './config.component.html',
  styleUrls: ['./config.component.scss'],
})
export class ConfigComponent implements OnInit, OnDestroy {
  public frmGroup: UntypedFormGroup;
  sub: Subscription | null = null;
  pagamentos = [
    { id: '01', label: 'Dinheiro', selecionado: false },
    { id: '02', label: 'Cheque', selecionado: false },
    { id: '03', label: 'Cartão de Crédito', selecionado: false },
    { id: '04', label: 'Cartão de Débito', selecionado: false },
    { id: '05', label: 'Crédito Loja', selecionado: false },
    { id: '10', label: 'Vale Alimentação', selecionado: false },
    { id: '11', label: 'Vale Refeição', selecionado: false },
    { id: '12', label: 'Vale Presente', selecionado: false },
    { id: '13', label: 'Vale Combustível', selecionado: false },
    { id: '15', label: 'Boleto Bancário', selecionado: false },
    { id: '16', label: 'Depósito Bancário', selecionado: false },
    { id: '17', label: 'Pagamento Instantâneo(PIX)', selecionado: false },
    {
      id: '18',
      label: 'Transferência bancária, Carteira Digital',
      selecionado: false,
    },
    {
      id: '19',
      label: 'Programa de fidelidade, Cashback, Crédito Virtual',
      selecionado: false,
    },
    { id: '90', label: 'Sem pagamento', selecionado: false },
    { id: '99', label: 'Outros', selecionado: false },
  ];

  resultadoPagamentos: string = '';

  constructor(
    private readonly fb: UntypedFormBuilder,
    private readonly configService: ConfigService,
    private readonly setConfigService: SetConfigService,
    private readonly cnpjService: CnpjService
  ) {
    this.frmGroup = this.fb.group({
      modelo: new UntypedFormControl('59', [Validators.required]),
      flowBaseUrl: new UntypedFormControl('http://localhost:8089', [
        Validators.required,
        Validators.pattern('^(http|https)://.*'),
      ]),
      nserieSAT: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{3}$'),
      ]),
      numeroCaixa: new UntypedFormControl('1', [Validators.pattern('^[0-9]$')]),
      signAC: new UntypedFormControl('', [Validators.required]),
      fone: new UntypedFormControl('', []),
      name: new UntypedFormControl('', [Validators.required]),
      regimeTributario: new UntypedFormControl('', [Validators.required]),
      cnpj: new UntypedFormControl('', [Validators.required]),
      ie: new UntypedFormControl('', [Validators.required]),
      zipcode: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{5}$'),
      ]),
      addressName: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9]{1,}$'),
      ]),
      addressNeiborhood: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9]{1,}$'),
      ]),
      addressCity: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9]{1,}$'),
      ]),
      addressCityCode: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]$'),
      ]),
      addressState: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9]{1,}$'),
      ]),
      codeUf: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{2}$'),
      ]),
      addressNumber: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{1,}$'),
      ]),
      percentS: new UntypedFormControl(50, [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]),
      onlyMoney: new UntypedFormControl(0, [
        Validators.required,
        Validators.min(0),
        Validators.max(1),
      ]),
      emitirL: new UntypedFormControl(0, [
        Validators.required,
        Validators.min(0),
        Validators.max(1),
      ]),
      controleEstoque: new UntypedFormControl(0, [
        Validators.required,
        Validators.min(0),
        Validators.max(1),
      ]),
      errorAsSuccess: new UntypedFormControl(0, [
        Validators.required,
        Validators.min(0),
        Validators.max(1),
      ]),
      addressCpl: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9]{1,}$'),
      ]),
      ignoreCpf: new UntypedFormControl(0, [
        Validators.required,
        Validators.min(0),
        Validators.max(1),
      ]),
    });
  }

  ngOnInit(): void {
    this.sub = this.configService.config.subscribe({
      next: (data) => {
        if (!data) {
          return;
        }
        this.frmGroup.patchValue(data);
        console.log('Pagamentos:', data.pagamentos);

        this.pagamentos = data.pagamentos;
      },
    });
    this.configService.loadConfig();
  }
  onSubmit() {
    const body = this.frmGroup.value;
    body.tipoAmbiente = '1';
    body.pagamentos = JSON.stringify(this.pagamentos);
    this.setConfigService.execute(body).subscribe({
      next: (data) => {
        this.configService.config.next(data.item);
        Swal.fire({
          icon: 'success',
          title: 'Sucesso',
          text: 'As configurações foram salvas com sucesso!',
          showConfirmButton: true,
          timer: 2000,
        });
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Erro',
          text: 'Ocorreu um erro ao salvar as configurações. Por favor, tente novamente.',
          showConfirmButton: true,
        });
        console.error('Erro ao salvar configurações:', err);
      },
    });
  }
  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }

  consultarCNPJ() {
    const cnpj = this.frmGroup.get('cnpj')?.value;
    if (cnpj) {
      this.cnpjService.consultarCNPJ(cnpj).subscribe({
        next: (data) => {
          this.frmGroup.patchValue({
            name: data.nome,
            zipcode: data.cep?.replace(/\D/g, ''),
            addressName: data.logradouro?.toUpperCase(),
            addressNumber: data.numero,
            addressCpl:
              data.complemento?.toUpperCase() ||
              data.viacep?.complemento?.toUpperCase(),
            addressNeiborhood:
              data.viacep?.bairro?.toUpperCase() || data.bairro?.toUpperCase(),
            addressCity:
              data.viacep?.localidade?.toUpperCase() ||
              data.municipio?.toUpperCase(),
            addressCityCode: data.viacep?.ibge,
            addressState:
              data.viacep?.uf?.toUpperCase() || data.uf?.toUpperCase(),
            codeUf: data.viacep?.ibge?.substring(0, 2),
          });
          Swal.fire({
            icon: 'success',
            title: 'Sucesso',
            text: 'CNPJ consultado com sucesso!',
            showConfirmButton: true,
            timer: 2000,
          });
        },
        error: (err) => {
          Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: `Ocorreu um erro ao consultar o CNPJ. Por favor, tente novamente. ${err.message}`,
            showConfirmButton: true,
          });
        },
      });
    }
  }
  onCheckboxChange(pagamentoId: string, event: Event) {
    const pagamento = this.pagamentos.find(p => p.id === pagamentoId);
    if (pagamento) {
      pagamento.selecionado = (event.target as unknown as HTMLInputElement).checked;
    }
  }
}

/**
 *
 *
 SAT
01 - Dinheiro
02 - Cheque
03 - Cartão de Crédito
04 - Cartão de Débito
05 - Crédito Loja
10 - Vale Alimentação
11 - Vale Refeição
12 - Vale Presente
13 - Vale Combustível
15=Boleto Bancário
16=Depósito Bancário
17=Pagamento Instantâneo(PIX)
18=Transferência bancária,
Carteira Digital
19=Programa de fidelidade,
Cashback, Crédito Virtual
90= Sem pagamento
99 - Outros
 */

/** NFCe
 *
 *  01=Dinheiro
02=Cheque
03=Cartão de Crédito
04=Cartão de Débito
05=Crédito Loja
10=Vale Alimentação
11=Vale Refeição
12=Vale Presente
13=Vale Combustível
99=Outros

 */
