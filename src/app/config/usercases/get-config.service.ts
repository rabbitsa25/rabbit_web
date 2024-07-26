import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelope } from '@cecon-pub/envelope';
import { IConfig } from '../interfaces/i-config';
import { environment } from './../../../environments/environment';

@Injectable({providedIn: 'root'})
export class GetConfigService {
  private apiUrl = `${environment.apiBaseUrl ?? window.location.origin}`; // URL base da API
    constructor(
        private readonly httpClient: HttpClient,
    ) { }
    execute(){
        return this.httpClient.get<IEnvelope<IConfig>>(`${this.apiUrl}/config`);
    }
}
