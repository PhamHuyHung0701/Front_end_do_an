import { ApplicationConfig } from '@angular/core';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Lara from '@primeuix/themes/lara';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideAppInitializer } from '@angular/core';
import { appRoutes } from './app.routes';
import { LANGUAGES } from '@/config/constants';
import { HttpInterceptor } from '@/config/interceptors/http.interceptor';
import { SpinnerInterceptor } from '@/config/interceptors/spinner.interceptor';
import { provideTranslateInit } from '@/config/core/translate.config';
import { ConfirmationService, MessageService } from 'primeng/api';

export const appConfig: ApplicationConfig = {
    providers: [
        provideRouter(appRoutes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation()),
        provideHttpClient(withFetch(), withInterceptors([SpinnerInterceptor, HttpInterceptor])),
        provideAnimationsAsync(),
        providePrimeNG({
            theme: {
                preset: Lara,
                options: { darkModeSelector: '.app-dark' }
            }
        }),
        provideTranslateService({
            fallbackLang: LANGUAGES.DEFAULT_LANGUAGE,
            loader: provideTranslateHttpLoader({
                prefix: './assets/i18n/',
                suffix: '.json'
            })
        }),
        provideAppInitializer(provideTranslateInit()),
        MessageService,
        ConfirmationService
    ]
};
