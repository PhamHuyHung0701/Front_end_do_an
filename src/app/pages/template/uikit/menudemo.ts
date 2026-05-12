import { Component } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { ContextMenuModule } from 'primeng/contextmenu';
import { CommonModule } from '@angular/common';
import { MenuModule } from 'primeng/menu';
import { ButtonModule } from 'primeng/button';
import { MegaMenuModule } from 'primeng/megamenu';
import { PanelMenuModule } from 'primeng/panelmenu';
import { TabsModule } from 'primeng/tabs';
import { MenubarModule } from 'primeng/menubar';
import { InputTextModule } from 'primeng/inputtext';
import { StepperModule } from 'primeng/stepper';
import { IconField, IconFieldModule } from 'primeng/iconfield';
import { InputIcon, InputIconModule } from 'primeng/inputicon';

@Component({
    selector: 'app-menu-demo',
    standalone: true,
    imports: [
        CommonModule,
        BreadcrumbModule,
        TieredMenuModule,
        IconFieldModule,
        InputIconModule,
        MenuModule,
        ButtonModule,
        ContextMenuModule,
        MegaMenuModule,
        PanelMenuModule,
        TabsModule,
        MenubarModule,
        InputTextModule,
        TabsModule,
        StepperModule,
        TabsModule,
        IconField,
        InputIcon
    ],
    template: `
        <div class="card">
            <div class="font-semibold text-xl mb-4">Menubar</div>
            <p-menubar [model]="nestedMenuItems">
                <ng-template #end>
                    <p-iconfield>
                        <p-inputicon class="fa fa-search" />
                        <input type="text" pInputText placeholder="Search" />
                    </p-iconfield>
                </ng-template>
            </p-menubar>
        </div>

        <div class="card">
            <div class="font-semibold text-xl mb-4">Breadcrumb</div>
            <p-breadcrumb [model]="breadcrumbItems" [home]="breadcrumbHome"></p-breadcrumb>
        </div>

        <div class="flex flex-col md:flex-row gap-8">
            <div class="md:w-1/2">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">Steps</div>
                    <p-stepper [value]="1">
                        <p-step-list>
                            <p-step [value]="1">Header I</p-step>
                            <p-step [value]="2">Header II</p-step>
                            <p-step [value]="3">Header III</p-step>
                        </p-step-list>
                    </p-stepper>
                </div>
            </div>
            <div class="md:w-1/2">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">TabMenu</div>
                    <p-tabs [value]="0">
                        <p-tablist>
                            <p-tab [value]="0">Header I</p-tab>
                            <p-tab [value]="1">Header II</p-tab>
                            <p-tab [value]="2">Header III</p-tab>
                        </p-tablist>
                    </p-tabs>
                </div>
            </div>
        </div>

        <div class="flex flex-col md:flex-row gap-8 mt-6">
            <div class="md:w-1/3">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">Tiered Menu</div>
                    <p-tieredmenu [model]="tieredMenuItems"></p-tieredmenu>
                </div>
            </div>
            <div class="md:w-1/3">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">Plain Menu</div>
                    <p-menu [model]="menuItems"></p-menu>
                </div>
            </div>
            <div class="md:w-1/3">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">Overlay Menu</div>
                    <p-menu #menu [popup]="true" [model]="overlayMenuItems"></p-menu>
                    <button type="button" pButton icon="fa fa-chevron-down" label="Options" (click)="menu.toggle($event)" style="width:auto"></button>
                </div>

                <div class="card" #anchor>
                    <div class="font-semibold text-xl mb-4">Context Menu</div>
                    Right click to display.
                    <p-contextmenu [target]="anchor" [model]="contextMenuItems"></p-contextmenu>
                </div>
            </div>
        </div>

        <div class="flex flex-col md:flex-row gap-8 mt-8">
            <div class="md:w-1/2">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">MegaMenu | Horizontal</div>
                    <p-megamenu [model]="megaMenuItems" />

                    <div class="font-semibold text-xl mb-4 mt-8">MegaMenu | Vertical</div>
                    <p-megamenu [model]="megaMenuItems" orientation="vertical" />
                </div>
            </div>
            <div class="md:w-1/2">
                <div class="card">
                    <div class="font-semibold text-xl mb-4">PanelMenu</div>
                    <p-panelmenu [model]="panelMenuItems" />
                </div>
            </div>
        </div>
    `
})
export class MenuDemo {
    nestedMenuItems = [
        {
            label: 'Customers',
            icon: 'fa fa-fw fa-table',
            items: [
                {
                    label: 'New',
                    icon: 'fa fa-fw fa-user-plus',
                    items: [
                        {
                            label: 'Customer',
                            icon: 'fa fa-fw fa-plus'
                        },
                        {
                            label: 'Duplicate',
                            icon: 'fa fa-fw fa-copy'
                        }
                    ]
                },
                {
                    label: 'Edit',
                    icon: 'fa fa-fw fa-user-edit'
                }
            ]
        },
        {
            label: 'Orders',
            icon: 'fa fa-fw fa-shopping-cart',
            items: [
                {
                    label: 'View',
                    icon: 'fa fa-fw fa-list'
                },
                {
                    label: 'Search',
                    icon: 'fa fa-fw fa-search'
                }
            ]
        },
        {
            label: 'Shipments',
            icon: 'fa fa-fw fa-envelope',
            items: [
                {
                    label: 'Tracker',
                    icon: 'fa fa-fw fa-compass'
                },
                {
                    label: 'Map',
                    icon: 'fa fa-fw fa-map-marker'
                },
                {
                    label: 'Manage',
                    icon: 'fa fa-fw fa-pencil'
                }
            ]
        },
        {
            label: 'Profile',
            icon: 'fa fa-fw fa-user',
            items: [
                {
                    label: 'Settings',
                    icon: 'fa fa-fw fa-cog'
                },
                {
                    label: 'Billing',
                    icon: 'fa fa-fw fa-file'
                }
            ]
        },
        {
            label: 'Quit',
            icon: 'fa fa-fw fa-sign-out'
        }
    ];
    breadcrumbHome = { icon: 'fa fa-home', to: '/' };
    breadcrumbItems = [{ label: 'Computer' }, { label: 'Notebook' }, { label: 'Accessories' }, { label: 'Backpacks' }, { label: 'Item' }];
    tieredMenuItems = [
        {
            label: 'Customers',
            icon: 'fa fa-fw fa-table',
            items: [
                {
                    label: 'New',
                    icon: 'fa fa-fw fa-user-plus',
                    items: [
                        {
                            label: 'Customer',
                            icon: 'fa fa-fw fa-plus'
                        },
                        {
                            label: 'Duplicate',
                            icon: 'fa fa-fw fa-copy'
                        }
                    ]
                },
                {
                    label: 'Edit',
                    icon: 'fa fa-fw fa-user-edit'
                }
            ]
        },
        {
            label: 'Orders',
            icon: 'fa fa-fw fa-shopping-cart',
            items: [
                {
                    label: 'View',
                    icon: 'fa fa-fw fa-list'
                },
                {
                    label: 'Search',
                    icon: 'fa fa-fw fa-search'
                }
            ]
        },
        {
            label: 'Shipments',
            icon: 'fa fa-fw fa-envelope',
            items: [
                {
                    label: 'Tracker',
                    icon: 'fa fa-fw fa-compass'
                },
                {
                    label: 'Map',
                    icon: 'fa fa-fw fa-map-marker'
                },
                {
                    label: 'Manage',
                    icon: 'fa fa-fw fa-pencil'
                }
            ]
        },
        {
            label: 'Profile',
            icon: 'fa fa-fw fa-user',
            items: [
                {
                    label: 'Settings',
                    icon: 'fa fa-fw fa-cog'
                },
                {
                    label: 'Billing',
                    icon: 'fa fa-fw fa-file'
                }
            ]
        },
        {
            separator: true
        },
        {
            label: 'Quit',
            icon: 'fa fa-fw fa-sign-out'
        }
    ];
    overlayMenuItems = [
        {
            label: 'Save',
            icon: 'fa fa-save'
        },
        {
            label: 'Update',
            icon: 'fa fa-refresh'
        },
        {
            label: 'Delete',
            icon: 'fa fa-trash'
        },
        {
            separator: true
        },
        {
            label: 'Home',
            icon: 'fa fa-home'
        }
    ];
    menuItems = [
        {
            label: 'Customers',
            items: [
                {
                    label: 'New',
                    icon: 'fa fa-fw fa-plus'
                },
                {
                    label: 'Edit',
                    icon: 'fa fa-fw fa-user-edit'
                }
            ]
        },
        {
            label: 'Orders',
            items: [
                {
                    label: 'View',
                    icon: 'fa fa-fw fa-list'
                },
                {
                    label: 'Search',
                    icon: 'fa fa-fw fa-search'
                }
            ]
        }
    ];
    contextMenuItems = [
        {
            label: 'Save',
            icon: 'fa fa-save'
        },
        {
            label: 'Update',
            icon: 'fa fa-refresh'
        },
        {
            label: 'Delete',
            icon: 'fa fa-trash'
        },
        {
            separator: true
        },
        {
            label: 'Options',
            icon: 'fa fa-cog'
        }
    ];
    megaMenuItems = [
        {
            label: 'Fashion',
            icon: 'fa fa-fw fa-tag',
            items: [
                [
                    {
                        label: 'Woman',
                        items: [{ label: 'Woman Item' }, { label: 'Woman Item' }, { label: 'Woman Item' }]
                    },
                    {
                        label: 'Men',
                        items: [{ label: 'Men Item' }, { label: 'Men Item' }, { label: 'Men Item' }]
                    }
                ],
                [
                    {
                        label: 'Kids',
                        items: [{ label: 'Kids Item' }, { label: 'Kids Item' }]
                    },
                    {
                        label: 'Luggage',
                        items: [{ label: 'Luggage Item' }, { label: 'Luggage Item' }, { label: 'Luggage Item' }]
                    }
                ]
            ]
        },
        {
            label: 'Electronics',
            icon: 'fa fa-fw fa-desktop',
            items: [
                [
                    {
                        label: 'Computer',
                        items: [{ label: 'Computer Item' }, { label: 'Computer Item' }]
                    },
                    {
                        label: 'Camcorder',
                        items: [{ label: 'Camcorder Item' }, { label: 'Camcorder Item' }, { label: 'Camcorder Item' }]
                    }
                ],
                [
                    {
                        label: 'TV',
                        items: [{ label: 'TV Item' }, { label: 'TV Item' }]
                    },
                    {
                        label: 'Audio',
                        items: [{ label: 'Audio Item' }, { label: 'Audio Item' }, { label: 'Audio Item' }]
                    }
                ],
                [
                    {
                        label: 'Sports.7',
                        items: [{ label: 'Sports.7.1' }, { label: 'Sports.7.2' }]
                    }
                ]
            ]
        },
        {
            label: 'Furniture',
            icon: 'fa fa-fw fa-image',
            items: [
                [
                    {
                        label: 'Living Room',
                        items: [{ label: 'Living Room Item' }, { label: 'Living Room Item' }]
                    },
                    {
                        label: 'Kitchen',
                        items: [{ label: 'Kitchen Item' }, { label: 'Kitchen Item' }, { label: 'Kitchen Item' }]
                    }
                ],
                [
                    {
                        label: 'Bedroom',
                        items: [{ label: 'Bedroom Item' }, { label: 'Bedroom Item' }]
                    },
                    {
                        label: 'Outdoor',
                        items: [{ label: 'Outdoor Item' }, { label: 'Outdoor Item' }, { label: 'Outdoor Item' }]
                    }
                ]
            ]
        },
        {
            label: 'Sports',
            icon: 'fa fa-fw fa-star',
            items: [
                [
                    {
                        label: 'Basketball',
                        items: [{ label: 'Basketball Item' }, { label: 'Basketball Item' }]
                    },
                    {
                        label: 'Football',
                        items: [{ label: 'Football Item' }, { label: 'Football Item' }, { label: 'Football Item' }]
                    }
                ],
                [
                    {
                        label: 'Tennis',
                        items: [{ label: 'Tennis Item' }, { label: 'Tennis Item' }]
                    }
                ]
            ]
        }
    ];
    panelMenuItems = [
        {
            label: 'Customers',
            icon: 'fa fa-fw fa-table',
            items: [
                {
                    label: 'New',
                    icon: 'fa fa-fw fa-user-plus',
                    items: [
                        {
                            label: 'Customer',
                            icon: 'fa fa-fw fa-plus'
                        },
                        {
                            label: 'Duplicate',
                            icon: 'fa fa-fw fa-copy'
                        }
                    ]
                },
                {
                    label: 'Edit',
                    icon: 'fa fa-fw fa-user-edit'
                }
            ]
        },
        {
            label: 'Orders',
            icon: 'fa fa-fw fa-shopping-cart',
            items: [
                {
                    label: 'View',
                    icon: 'fa fa-fw fa-list'
                },
                {
                    label: 'Search',
                    icon: 'fa fa-fw fa-search'
                }
            ]
        },
        {
            label: 'Shipments',
            icon: 'fa fa-fw fa-envelope',
            items: [
                {
                    label: 'Tracker',
                    icon: 'fa fa-fw fa-compass'
                },
                {
                    label: 'Map',
                    icon: 'fa fa-fw fa-map-marker'
                },
                {
                    label: 'Manage',
                    icon: 'fa fa-fw fa-pencil'
                }
            ]
        },
        {
            label: 'Profile',
            icon: 'fa fa-fw fa-user',
            items: [
                {
                    label: 'Settings',
                    icon: 'fa fa-fw fa-cog'
                },
                {
                    label: 'Billing',
                    icon: 'fa fa-fw fa-file'
                }
            ]
        }
    ];
}
