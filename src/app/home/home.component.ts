import { Component, OnDestroy, OnInit } from '@angular/core';
import _ from 'lodash-es';
import { Subscription } from 'rxjs';
import { ConfigService } from './../config/config.service';
import { IConfig } from './../config/interfaces/i-config';
import { IResume } from './../config/interfaces/i-resume';
import { ResumeService } from './../config/resume.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit, OnDestroy {
  toastShow: boolean = false;
  title = 'SMART RABBIT';
  config: IConfig | null;
  resumes: IResume[] = [];
  subs: Subscription[] = [];
  constructor(
    private readonly configService: ConfigService,
    private readonly resumeService: ResumeService
  ) {
    this.config = null;
  }

  ngOnDestroy(): void {
    for (const sub of this.subs) {
      sub.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.subs.push(
      this.configService.config.subscribe({
        next: (data) => {
          this.config = data;
        },
      })
    );
    this.subs.push(
      this.resumeService.resumes.subscribe({
        next: (data) => {
          this.resumes = data;
        },
      })
    );
    this.resumeService.load();
  }

  toogleToast() {
    this.resumeService.load();
  }

  public get totalS() {
    return _.sumBy(this.resumes, (x: any) => x.amountS);
  }
  get totalN() {
    return _.sumBy(this.resumes, (x: any) => x.amountN);
  }
  get percentS() {
    var total = this.totalS + this.totalN;
    var totalS = this.totalS;
    if (total == 0) {
      return 0;
    }
    if (totalS == 0) {
      return 0;
    }
    return Math.round((totalS / total) * 100 * 100) / 100;
  }
  get percentN() {
    var total = this.totalS + this.totalN;
    var totalN = this.totalN;
    if (total == 0) {
      return 0;
    }
    if (totalN == 0) {
      return 0;
    }
    return Math.round((totalN / total) * 100 * 100) / 100;
  }
}
