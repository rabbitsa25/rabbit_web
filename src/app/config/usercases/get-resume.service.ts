import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnvelopeArray } from '@cecon-pub/envelope';
import { IResume } from '../interfaces/i-resume';
import { environment } from './../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GetResumeService {
  private apiUrl = `${
    environment.apiBaseUrl ?? window.location.origin
  }`; // URL base da API
  constructor(private readonly httpClient: HttpClient) {}
  execute() {
    return this.httpClient.get<IEnvelopeArray<IResume>>(
      `${this.apiUrl}/resumes`
    );
  }
}
