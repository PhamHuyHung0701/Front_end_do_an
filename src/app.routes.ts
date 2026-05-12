import { Routes } from '@angular/router';
import { AppLayout } from '@/layout/component/app.layout';
import { Dashboard } from '@/pages/template/dashboard/dashboard';
import { Documentation } from '@/pages/template/documentation/documentation';
import { Landing } from '@/pages/template/landing/landing';
import { Notfound } from '@/pages/template/notfound/notfound';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            {
                path: 'template',
                children: [
                    { path: '', component: Dashboard },
                    { path: 'uikit', loadChildren: () => import('@/pages/template/uikit/uikit.routes') },
                    { path: 'documentation', component: Documentation },
                    { path: 'pages', loadChildren: () => import('@/pages/template/pages.routes') },
                    { path: 'landing', component: Landing },
                    { path: 'notfound', component: Notfound },
                    { path: 'auth', loadChildren: () => import('./app/pages/template/auth/auth.routes') }
                ]
            }
        ]
    },
    {
        path: 'error',
        children: [{ path: '', loadChildren: () => import('@/pages/error/error.routes') }]
    },
    { path: '**', redirectTo: '/template/notfound' }
];
