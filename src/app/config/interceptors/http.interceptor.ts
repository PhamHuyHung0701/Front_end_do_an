import { inject, Injector } from '@angular/core';
import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { COMMON_VALUE, MESSAGE } from '../constants';
import { MessageService } from 'primeng/api';
import { TranslateService } from '@ngx-translate/core';

export const HttpInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
    const messageService = inject(MessageService);
    const injector = inject(Injector);
    return next(req).pipe(catchError((res: any) => handleError(res, messageService, injector)));
};

function handleError(res: any, messageService: MessageService, injector: Injector): Observable<never> {
    const translateService = injector.get(TranslateService);
    if (res.status == 401 && !res.url.includes('/api/auth/login')) {
        setTimeout(() => {
            messageService.add({
                severity: MESSAGE.SEVERITY.ERROR,
                summary: translateService.instant('MESSAGE.TITLE.ERROR'),
                detail: translateService.instant('AUTH.SESSION_EXPIRED'),
                life: COMMON_VALUE.LIFE_TIME_MESSAGE
            });
            // Use window.location for navigation to avoid circular dependency
            window.location.href = '/auth/sign-in';
        }, COMMON_VALUE.DEFAULT_TIMEOUT);
    } else if (res.status == 403) {
        setTimeout(() => {
            window.location.href = '/error/403';
        }, COMMON_VALUE.DEFAULT_TIMEOUT);
    } else if (res.status == 404) {
        setTimeout(() => {
            window.location.href = '/error/404';
        }, COMMON_VALUE.DEFAULT_TIMEOUT);
    } else if (res.status == 500) {
        setTimeout(() => {
            messageService.add({
                severity: MESSAGE.SEVERITY.ERROR,
                summary: translateService.instant('MESSAGE.TITLE.ERROR'),
                detail: translateService.instant('COMMON.SERVER_ERROR'),
                life: COMMON_VALUE.LIFE_TIME_MESSAGE
            });
        }, COMMON_VALUE.DEFAULT_TIMEOUT);
    } else {
        const errorMessage = res.error?.description || res.error?.message || res.error?.detail || translateService.instant('MESSAGE.COMMON.BAD_REQUEST');
        setTimeout(() => {
            messageService.add({
                severity: MESSAGE.SEVERITY.ERROR,
                summary: translateService.instant('MESSAGE.TITLE.ERROR'),
                detail: errorMessage,
                life: COMMON_VALUE.LIFE_TIME_MESSAGE
            });
        }, COMMON_VALUE.DEFAULT_TIMEOUT);
    }
    return throwError(() => res);
}
