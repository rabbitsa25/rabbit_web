import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/shared/shared.module';
import { RelatorioVendasComponent } from './relatorio-vendas.component';
@NgModule({
  imports: [CommonModule, SharedModule],
  exports: [RelatorioVendasComponent],
  declarations: [RelatorioVendasComponent],
  providers: [],
})
export class RelatorioVendasModule {}
