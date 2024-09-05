import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { HomeComponent } from './home.component';
import { RelatorioVendasModule } from './relatorio-vendas/relatorio-vendas.module';
@NgModule({
  imports: [CommonModule, SharedModule, RelatorioVendasModule],
  exports: [],
  declarations: [HomeComponent],
  providers: [],
})
export class HomeModule {}
