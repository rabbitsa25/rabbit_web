import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from './../../shared/shared.module';
import { ConfigComponent } from './config.component';

@NgModule({
    imports: [
        CommonModule,
        SharedModule,
    ],
    exports: [],
    declarations: [
        ConfigComponent
    ],
    providers: [],
})
export class ConfigModule { }
