import { Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
    providedIn: 'root'
})
export class SpinnerService {
    requestCount = 0;

    constructor(private readonly spinner: NgxSpinnerService) {}

    show() {
        this.requestCount++;
        this.spinner.show().then();
    }

    hide() {
        this.requestCount--;
        if (this.requestCount <= 0) {
            this.requestCount = 0;
            this.spinner.hide().then();
        }
    }
}
