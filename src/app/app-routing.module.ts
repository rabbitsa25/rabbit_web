import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { ConfigComponent } from './config/config.component';
import { ConfigModule } from './config/config.module';
import { HomeComponent } from './home/home.component';
import { HomeModule } from './home/home.module';

const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'config', component: ConfigComponent },
];

@NgModule({
    imports: [
        RouterModule.forRoot(routes),
        CommonModule,
        SharedModule,
        ConfigModule,
        HomeModule,
    ],
    exports: [RouterModule]
})
export class AppRoutingModule { }
