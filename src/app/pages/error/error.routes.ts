import { Routes } from '@angular/router';
import { PermissionDenied } from '@/pages/error/permission-denied/permission-denied';
import { NotFound } from '@/pages/error/not-found/not-found';
import { InternalServer } from '@/pages/error/internal-server/internal-server';

export default [
    { path: '403', component: PermissionDenied },
    { path: '404', component: NotFound },
    { path: '500', component: InternalServer }
] as Routes;
