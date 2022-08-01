import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ConfigService } from './config/config.service';
import { SetConfigService } from './config/usercases/set-config.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
    public frmGroup: FormGroup;
    sub: Subscription | null = null;
    title = 'SMART PROXY';
    constructor(
        private readonly fb: FormBuilder,
        private readonly configService: ConfigService,
        private readonly setConfigService: SetConfigService,
    ) {        
        this.frmGroup = this.fb.group({
            flowBaseUrl: new FormControl('HTTP://', ([Validators.required, Validators.pattern('^(http|https)://.*')])),
            nserieSAT: new FormControl('', ([Validators.required, Validators.pattern('^[0-9]{3}$')])),
            signAC: new FormControl('', ([Validators.required])),
            name: new FormControl('', ([Validators.required])),
            regimeTributario: new FormControl('', ([Validators.required])),
            cnpj: new FormControl('', ([Validators.required])),
            zipcode: new FormControl('', ([Validators.required, Validators.pattern('^[0-9]{5}$')])),
            addressName: new FormControl('', ([Validators.required, Validators.pattern('^[a-zA-Z0-9]{1,}$')])),
            addressNeiborhood: new FormControl('', ([Validators.required, Validators.pattern('^[a-zA-Z0-9]{1,}$')])),
            addressCity: new FormControl('', ([Validators.required, Validators.pattern('^[a-zA-Z0-9]{1,}$')])),
            addressState: new FormControl('', ([Validators.required, Validators.pattern('^[a-zA-Z0-9]{1,}$')])),
            codeUf: new FormControl(35, ([Validators.required, Validators.pattern('^[0-9]{2}$')])),            
            addressNumber: new FormControl('', ([Validators.required, Validators.pattern('^[0-9]{1,}$')])),
            addressCpl: new FormControl('', ([Validators.required, Validators.pattern('^[a-zA-Z0-9]{1,}$')])),
        });
    }
    
    
    ngOnInit(): void {
        this.sub = this.configService.config.subscribe({
            next: (data) => {
                if (!data) { return; }
                this.frmGroup.patchValue(data);
            }
        });
        this.configService.loadConfig();
    }
    onSubmit() {
        const body = this.frmGroup.value;
        this.setConfigService.execute(body).subscribe({
            next: (data) => {
                // this.configService.config.next(data.item);
            }
        });
    }
    ngOnDestroy(): void {
        if(this.sub){
            this.sub.unsubscribe();
        }
    }
}

