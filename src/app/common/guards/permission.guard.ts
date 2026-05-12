import { ActivatedRouteSnapshot, CanActivateChildFn, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { KEY_STORE } from '@/config/constants';
import { inject } from '@angular/core';
import { SecurityService } from '@/services/common/security.service';

export const permissionGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const router = inject(Router);
    const securityService = inject(SecurityService);
    const token = localStorage.getItem(KEY_STORE.TOKEN);
    const menuItems = JSON.parse(securityService.decrypt(localStorage.getItem(KEY_STORE.MENU) ?? '') ?? '[]');
    if (!token) {
        return router.createUrlTree(['/auth/sign-in']);
    }
    const routePath = state.url;

    const hasAccess = menuItems.some((item: any) => {
        return (
            item.url == routePath ||
            item.subMenu?.some((child: any) => {
                return child.url == routePath;
            })
        );
    });
    if (!hasAccess) {
        return router.createUrlTree(['/error/403']);
    }
    return true;
};

export const permissionGuardChild: CanActivateChildFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => permissionGuard(route, state);
