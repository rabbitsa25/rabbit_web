import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelope } from '@cecon-pub/envelope';
import { IConfig } from '../interfaces/i-config';

@Injectable({providedIn: 'root'})
export class GetConfigService {
    constructor(
        private readonly httpClient: HttpClient,
    ) { }
    execute(){
        return this.httpClient.get<IEnvelope<IConfig>>('http://localhost:8088/config');        
    }
}