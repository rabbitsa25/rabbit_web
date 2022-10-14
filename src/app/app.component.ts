import { Component, OnInit } from '@angular/core';
import { ConfigService } from './config/config.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    title = 'SMART RABBIT';
    constructor(
        private readonly configService: ConfigService,
    ) { }

    ngOnInit(): void {
        this.configService.loadConfig();
    }
}

