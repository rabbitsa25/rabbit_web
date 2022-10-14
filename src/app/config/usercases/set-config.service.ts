import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelope } from '@cecon-pub/envelope';
import { IConfig } from '../interfaces/i-config';
import { environment } from './../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SetConfigService {
    constructor(
        private readonly httpClient: HttpClient,
    ) { }
    execute(config: IConfig) {
        return this.httpClient.post<IEnvelope<IConfig>>(`${environment.apiUrl}/config`, config);
    }
}
