export interface MenuModel {
    label?: string;
    icon?: string;
    routerLink?: string;
    code?: string;
    bullet?: string;
    visible?: boolean;
    items?: MenuModel;
}
