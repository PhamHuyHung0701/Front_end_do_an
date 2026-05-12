import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';

@Injectable({
    providedIn: 'root'
})
export class CalendarService {
    private primeng = inject(PrimeNG);

    constructor(private translateService: TranslateService) {
        this.translateService.onLangChange.subscribe(() => {
            this.setTranslationCalendar();
        });
    }

    setTranslationCalendar() {
        const translation = {
            firstDayOfWeek: 0,
            dayNames: [
                this.translateService.instant('COMMON.SUNDAY_NAME'),
                this.translateService.instant('CALENDAR.MONDAY_NAME'),
                this.translateService.instant('CALENDAR.TUESDAY_NAME'),
                this.translateService.instant('CALENDAR.WEDNESDAY_NAME'),
                this.translateService.instant('CALENDAR.THURSDAY_NAME'),
                this.translateService.instant('CALENDAR.FRIDAY_NAME'),
                this.translateService.instant('CALENDAR.SATURDAY_NAME')
            ],
            dayNamesShort: [
                this.translateService.instant('CALENDAR.SUNDAY_NAME_SHORT'),
                this.translateService.instant('CALENDAR.MONDAY_NAME_SHORT'),
                this.translateService.instant('CALENDAR.TUESDAY_NAME_SHORT'),
                this.translateService.instant('CALENDAR.WEDNESDAY_NAME_SHORT'),
                this.translateService.instant('CALENDAR.THURSDAY_NAME_SHORT'),
                this.translateService.instant('CALENDAR.FRIDAY_NAME_SHORT'),
                this.translateService.instant('CALENDAR.SATURDAY_NAME_SHORT')
            ],
            dayNamesMin: [
                this.translateService.instant('CALENDAR.SUNDAY_NAME_MIN'),
                this.translateService.instant('CALENDAR.MONDAY_NAME_MIN'),
                this.translateService.instant('CALENDAR.TUESDAY_NAME_MIN'),
                this.translateService.instant('CALENDAR.WEDNESDAY_NAME_MIN'),
                this.translateService.instant('CALENDAR.THURSDAY_NAME_MIN'),
                this.translateService.instant('CALENDAR.FRIDAY_NAME_MIN'),
                this.translateService.instant('CALENDAR.SATURDAY_NAME_MIN')
            ],
            monthNames: [
                this.translateService.instant('CALENDAR.MONTH_NAME_1'),
                this.translateService.instant('CALENDAR.MONTH_NAME_2'),
                this.translateService.instant('CALENDAR.MONTH_NAME_3'),
                this.translateService.instant('CALENDAR.MONTH_NAME_4'),
                this.translateService.instant('CALENDAR.MONTH_NAME_5'),
                this.translateService.instant('CALENDAR.MONTH_NAME_6'),
                this.translateService.instant('CALENDAR.MONTH_NAME_7'),
                this.translateService.instant('CALENDAR.MONTH_NAME_8'),
                this.translateService.instant('CALENDAR.MONTH_NAME_9'),
                this.translateService.instant('CALENDAR.MONTH_NAME_10'),
                this.translateService.instant('CALENDAR.MONTH_NAME_11'),
                this.translateService.instant('CALENDAR.MONTH_NAME_12')
            ],
            monthNamesShort: [
                this.translateService.instant('CALENDAR.MONTH_NAME_1_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_2_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_3_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_4_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_5_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_6_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_7_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_8_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_9_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_10_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_11_SHORT'),
                this.translateService.instant('CALENDAR.MONTH_NAME_12_SHORT')
            ],
            today: this.translateService.instant('CALENDAR.TODAY'),
            clear: this.translateService.instant('CALENDAR.CLEAR'),
            weekHeader: this.translateService.instant('CALENDAR.WEEK_HEADER')
        };
        this.primeng.setTranslation(translation);
    }
}
