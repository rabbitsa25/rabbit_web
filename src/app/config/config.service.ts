import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IConfig } from './interfaces/i-config';
import { GetConfigService } from './usercases/get-config.service';

@Injectable({ providedIn: 'root' })
export class ConfigService {
    config: BehaviorSubject<IConfig | null> = new BehaviorSubject<IConfig | null>(null);
    constructor(
        private readonly getConfigService: GetConfigService
    ) { }

    loadConfig() {
        this.getConfigService.execute().subscribe({
            next: (data) => {
                this.config.next(data.item);
            }
        });
    }
}
