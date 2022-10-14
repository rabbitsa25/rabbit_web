import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IResume } from './interfaces/i-resume';
import { GetResumeService } from './usercases/get-resume.service';

@Injectable({ providedIn: 'root' })
export class ResumeService {
    resumes: BehaviorSubject<IResume[]> = new BehaviorSubject<IResume[]>([]);
    constructor(
        private readonly getResumeService: GetResumeService
    ) { }

    load() {
        this.getResumeService.execute().subscribe({
            next: (data) => {
                this.resumes.next(data.items);
            }
        });
    }
}
