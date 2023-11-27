import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelopeArray } from '@cecon-pub/envelope';
import { IResume } from '../interfaces/i-resume';
import { environment } from './../../../environments/environment';

@Injectable({providedIn: 'root'})
export class GetResumeService {
    constructor(
        private readonly httpClient: HttpClient,
    ) { }
    execute(){
        return this.httpClient.get<IEnvelopeArray<IResume>>(`${window.location.origin}/resumes`);
    }
}
