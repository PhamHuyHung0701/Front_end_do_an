import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `
        <ul class="layout-menu">
            @for (item of model; track item.id ?? $index; let i = $index) {
                @if (!item.separator) {
                    <li app-menuitem [item]="item" [index]="i" [root]="true"></li>
                } @else {
                    <li class="menu-separator"></li>
                }
            }
        </ul>
    `
})
export class AppMenu implements OnInit {
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Home',
                items: [{ label: 'Dashboard', icon: 'fa fa-fw fa-home', routerLink: ['/'] }]
            },
            {
                label: 'UI Components',
                items: [
                    { label: 'Form Layout', icon: 'fa fa-fw fa-id-card', routerLink: ['/uikit/formlayout'] },
                    { label: 'Input', icon: 'fa fa-fw fa-check-square', routerLink: ['/uikit/input'] },
                    { label: 'Button', icon: 'fa fa-fw fa-mobile', class: 'rotated-icon', routerLink: ['/uikit/button'] },
                    { label: 'Table', icon: 'fa fa-fw fa-table', routerLink: ['/uikit/table'] },
                    { label: 'List', icon: 'fa fa-fw fa-list', routerLink: ['/uikit/list'] },
                    { label: 'Tree', icon: 'fa fa-fw fa-share-alt', routerLink: ['/uikit/tree'] },
                    { label: 'Panel', icon: 'fa fa-fw fa-tablet', routerLink: ['/uikit/panel'] },
                    { label: 'Overlay', icon: 'fa fa-fw fa-clone', routerLink: ['/uikit/overlay'] },
                    { label: 'Media', icon: 'fa fa-fw fa-image', routerLink: ['/uikit/media'] },
                    { label: 'Menu', icon: 'fa fa-fw fa-bars', routerLink: ['/uikit/menu'] },
                    { label: 'Message', icon: 'fa fa-fw fa-comment', routerLink: ['/uikit/message'] },
                    { label: 'File', icon: 'fa fa-fw fa-file', routerLink: ['/uikit/file'] },
                    { label: 'Chart', icon: 'fa fa-fw fa-chart-bar', routerLink: ['/uikit/charts'] },
                    { label: 'Timeline', icon: 'fa fa-fw fa-calendar', routerLink: ['/uikit/timeline'] },
                    { label: 'Misc', icon: 'fa fa-fw fa-circle', routerLink: ['/uikit/misc'] }
                ]
            },
            {
                label: 'Pages',
                icon: 'fa fa-fw fa-briefcase',
                routerLink: ['/pages'],
                items: [
                    {
                        label: 'Landing',
                        icon: 'fa fa-fw fa-globe',
                        routerLink: ['/landing']
                    },
                    {
                        label: 'Auth',
                        icon: 'fa fa-fw fa-user',
                        items: [
                            {
                                label: 'Login',
                                icon: 'fa fa-fw fa-sign-in',
                                routerLink: ['/auth/login']
                            },
                            {
                                label: 'Error',
                                icon: 'fa fa-fw fa-times-circle',
                                routerLink: ['/auth/error']
                            },
                            {
                                label: 'Access Denied',
                                icon: 'fa fa-fw fa-lock',
                                routerLink: ['/auth/access']
                            }
                        ]
                    },
                    {
                        label: 'Crud',
                        icon: 'fa fa-fw fa-pencil',
                        routerLink: ['/pages/crud']
                    },
                    {
                        label: 'Not Found',
                        icon: 'fa fa-fw fa-exclamation-circle',
                        routerLink: ['/pages/notfound']
                    },
                    {
                        label: 'Empty',
                        icon: 'fa fa-fw fa-circle-off',
                        routerLink: ['/pages/empty']
                    }
                ]
            },
            {
                label: 'Hierarchy',
                items: [
                    {
                        label: 'Submenu 1',
                        icon: 'fa fa-fw fa-bookmark',
                        items: [
                            {
                                label: 'Submenu 1.1',
                                icon: 'fa fa-fw fa-bookmark',
                                items: [
                                    { label: 'Submenu 1.1.1', icon: 'fa fa-fw fa-bookmark' },
                                    { label: 'Submenu 1.1.2', icon: 'fa fa-fw fa-bookmark' },
                                    { label: 'Submenu 1.1.3', icon: 'fa fa-fw fa-bookmark' }
                                ]
                            },
                            {
                                label: 'Submenu 1.2',
                                icon: 'fa fa-fw fa-bookmark',
                                items: [{ label: 'Submenu 1.2.1', icon: 'fa fa-fw fa-bookmark' }]
                            }
                        ]
                    },
                    {
                        label: 'Submenu 2',
                        icon: 'fa fa-fw fa-bookmark',
                        items: [
                            {
                                label: 'Submenu 2.1',
                                icon: 'fa fa-fw fa-bookmark',
                                items: [
                                    { label: 'Submenu 2.1.1', icon: 'fa fa-fw fa-bookmark' },
                                    { label: 'Submenu 2.1.2', icon: 'fa fa-fw fa-bookmark' }
                                ]
                            },
                            {
                                label: 'Submenu 2.2',
                                icon: 'fa fa-fw fa-bookmark',
                                items: [{ label: 'Submenu 2.2.1', icon: 'fa fa-fw fa-bookmark' }]
                            }
                        ]
                    }
                ]
            },
            {
                label: 'Get Started',
                items: [
                    {
                        label: 'Documentation',
                        icon: 'fa fa-fw fa-book',
                        routerLink: ['/documentation']
                    },
                    {
                        label: 'View Source',
                        icon: 'fa fa-fw fa-github',
                        url: '/',
                        target: '_blank'
                    }
                ]
            }
        ];
    }
}
