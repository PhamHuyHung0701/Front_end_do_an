import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    standalone: true,
    selector: 'app-footer',
    imports: [TranslatePipe],
    template: `
        <div class="layout-footer">
            Powered by
            <a href="/" target="_blank" rel="noopener noreferrer" class="text-primary font-bold hover:underline">{{ 'PROJECT.OWNER' | translate }}</a>
        </div>
    `
})
export class AppFooter {}
