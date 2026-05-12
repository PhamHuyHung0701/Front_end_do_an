import { Routes } from '@angular/router';
import { Documentation } from '@/pages/template/documentation/documentation';
import { Crud } from './crud/crud';
import { Empty } from '@/pages/template/empty/empty';

export default [
    { path: 'documentation', component: Documentation },
    { path: 'crud', component: Crud },
    { path: 'empty', component: Empty },
    { path: '**', redirectTo: '/notfound' }
] as Routes;
