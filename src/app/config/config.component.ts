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

@Component({
  selector: 'app-config',
  templateUrl: './config.component.html',
  styleUrls: ['./config.component.scss'],
})
export class ConfigComponent implements OnInit, OnDestroy {
  public frmGroup: UntypedFormGroup;
  sub: Subscription | null = null;
  title = 'SMART PROXY';
  constructor(
    private readonly fb: UntypedFormBuilder,
    private readonly configService: ConfigService,
    private readonly setConfigService: SetConfigService
  ) {
    this.frmGroup = this.fb.group({
      modelo: new UntypedFormControl('59', [
        Validators.required,
      ]),
      flowBaseUrl: new UntypedFormControl('http://localhost:8089', [
        Validators.required,
        Validators.pattern('^(http|https)://.*'),
      ]),
      nserieSAT: new UntypedFormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{3}$'),
      ]),
      numeroCaixa: new UntypedFormControl('1', [
        Validators.pattern('^[0-9]$'),
      ]),
      signAC: new UntypedFormControl('', [Validators.required]),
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
      },
    });
    this.configService.loadConfig();
  }
  onSubmit() {
    const body = this.frmGroup.value;
    body.tipoAmbiente = '1';
    this.setConfigService.execute(body).subscribe({
      next: (data) => {
        // this.configService.config.next(data.item);
      },
    });
  }
  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
