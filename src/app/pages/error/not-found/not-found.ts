import { Component } from '@angular/core';
import { COMMON_VALUE } from '@/config/constants';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
    selector: 'app-not-found',
    standalone: true,
    templateUrl: './not-found.html',
    imports: [RouterLink, TranslatePipe, NgOptimizedImage],
    styleUrl: './not-found.scss'
})
export class NotFound {
    protected readonly COMMON_VALUE = COMMON_VALUE;
}
