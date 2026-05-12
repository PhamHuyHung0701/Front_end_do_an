import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { KEY_STORE, LANGUAGES } from '@/config/constants';
import { TranslateService } from '@ngx-translate/core';
import { SecurityService } from '@/services/common/security.service';
import { NgxSpinnerComponent } from 'ngx-spinner';
import { Toast } from 'primeng/toast';
import { ConfirmDialog } from 'primeng/confirmdialog';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule, NgxSpinnerComponent, Toast, ConfirmDialog],
    template: `
        <p-toast></p-toast>
        <p-confirmDialog></p-confirmDialog>
        <router-outlet />
        <ngx-spinner bdColor="rgba(51,51,51,0.8)" size="large" color="var(--primary-color)" type="ball-scale-ripple-multiple" [fullScreen]="true"></ngx-spinner>
    `
})
export class AppComponent {
    selectedLanguage = localStorage.getItem(KEY_STORE.LOCALIZATION) ?? LANGUAGES.DEFAULT_LANGUAGE;

    constructor(
        private readonly translateService: TranslateService,
        private readonly securityService: SecurityService
    ) {}

    ngOnInit() {
        this.initLanguage();
    }

    private initLanguage() {
        if (this.selectedLanguage) {
            this.setLanguage(this.selectedLanguage);
        } else {
            this.setLanguageFromBrowser();
        }
    }

    private setLanguage(lang: string) {
        this.selectedLanguage = lang;
        localStorage.setItem(KEY_STORE.LOCALIZATION, lang);
        this.translateService.use(lang);
    }

    private setLanguageFromBrowser() {
        const browserLanguage = navigator.language.split('-')[0];
        const useLang = LANGUAGES.SUPPORTED_LANGUAGES.some((l) => l.code === browserLanguage) ? browserLanguage : LANGUAGES.DEFAULT_LANGUAGE;
        this.setLanguage(useLang);
    }
}
