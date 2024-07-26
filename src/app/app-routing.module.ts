import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { ConfigComponent } from './config/config.component';
import { HomeComponent } from './home/home.component';
import { ProdutosComponent } from './produtos/produtos.component';
import { HomeModule } from './home/home.module';
import { ConfigModule } from './config/config.module';
import { ProdutosModule } from './produtos/produtos.module';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'config', component: ConfigComponent },
  {
    path: 'produtos',
    component: ProdutosComponent,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
    CommonModule,
    SharedModule,
    HomeModule,
    ConfigModule,
    ProdutosModule,
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
