import {Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { NgOptimizedImage } from '@angular/common';
import { COMMON_VALUE } from '@/config/constants';

@Component({
    selector: 'app-permission-denied',
    standalone: true,
    templateUrl: './permission-denied.html',
    imports: [RouterLink, TranslatePipe, NgOptimizedImage],
    styleUrl: './permission-denied.scss'
})
export class PermissionDenied {
    protected readonly COMMON_VALUE = COMMON_VALUE;
}
