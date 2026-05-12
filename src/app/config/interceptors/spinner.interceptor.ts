import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, finalize } from 'rxjs/operators';
import { SpinnerService } from '@/services/common/spinner.service';

export const SpinnerInterceptor: HttpInterceptorFn = (req, next) => {
    const spinner = inject(SpinnerService);
    const skipSpinner = req.headers.get('X-Skip-Spinner');
    if (!skipSpinner) {
        spinner.show();
    }
    return next(req).pipe(
        delay(500),
        finalize(() => {
            if (!skipSpinner) {
                spinner.hide();
            }
        })
    );
};
