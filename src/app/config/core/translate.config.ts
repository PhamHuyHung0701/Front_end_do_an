import { TranslateService } from '@ngx-translate/core';
import { KEY_STORE, LANGUAGES } from '@/config/constants';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export function provideTranslateInit() {
    return () => {
        const translate = inject(TranslateService);
        const savedLang = localStorage.getItem(KEY_STORE.LOCALIZATION);
        const browserLang = navigator.language.split('-')[0];
        const useLang = savedLang ?? (LANGUAGES.SUPPORTED_LANGUAGES.some((l) => l.code === browserLang) ? browserLang : LANGUAGES.DEFAULT_LANGUAGE);
        translate.setFallbackLang(LANGUAGES.DEFAULT_LANGUAGE);
        return firstValueFrom(translate.use(useLang));
    };
}
