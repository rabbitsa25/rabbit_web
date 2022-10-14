import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@NgModule({
  imports: [ReactiveFormsModule, FormsModule, BrowserModule, HttpClientModule],
  exports: [BrowserModule, ReactiveFormsModule, FormsModule, HttpClientModule],
  declarations: [],
  providers: [],
})
export class SharedModule {}
