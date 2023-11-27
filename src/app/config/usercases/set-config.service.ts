import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelope } from '@cecon-pub/envelope';
import { IConfig } from '../interfaces/i-config';

@Injectable({ providedIn: 'root' })
export class SetConfigService {
    constructor(
        private readonly httpClient: HttpClient,
    ) { }
    execute(config: IConfig) {
        return this.httpClient.post<IEnvelope<IConfig>>(`${window.location.origin}/config`, config);
    }
}
