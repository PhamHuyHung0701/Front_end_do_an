import {Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { COMMON_VALUE } from '@/config/constants';

@Component({
    selector: 'app-internal-server',
    standalone: true,
    templateUrl: './internal-server.html',
    imports: [RouterLink, NgOptimizedImage, TranslatePipe],
    styleUrl: './internal-server.scss'
})
export class InternalServer {
    protected readonly COMMON_VALUE = COMMON_VALUE;
}
