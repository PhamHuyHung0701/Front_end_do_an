import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { KEY_STORE } from '@/config/constants';

export const loggedInGuard: CanActivateFn = () => {
    const router = inject(Router);
    const token = localStorage.getItem(KEY_STORE.TOKEN);
    if (token) {
        return router.createUrlTree(['/']);
    }
    return true;
};

export const notLoggedInGuard: CanActivateFn = () => {
    const router = inject(Router);
    const token = localStorage.getItem(KEY_STORE.TOKEN);
    if (!token) {
        return router.createUrlTree(['/auth/sign-in']);
    }
    return true;
};
