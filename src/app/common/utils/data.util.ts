import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Converts a date from `dd/mm/yyyy` format to ISO `yyyy-mm-ddThh:mm:ss` format.
 *
 * @param {string} inputDate - The input date string in `dd/mm/yyyy` format.
 * @param {boolean} type - A boolean flag that determines the time in the formatted string.
 *                          If `true`, the time will be set to `T00:00:00` (start of day).
 *                          If `false`, the time will be set to `T23:59:59` (end of day).
 * @returns {string} The formatted date string in ISO format.
 */
export function convertLocalDateTimeFormat(inputDate: any, type: boolean): any {
    const parts = inputDate.split('/');
    const day = parts[0];
    const month = parts[1];
    const year = parts[2];
    let formattedDate = `${year}-${month}-${day}`;
    if (type) {
        formattedDate += `T00:00:00`;
    } else {
        formattedDate += `T23:59:59`;
    }
    return formattedDate;
}

/**
 * Validates a password match between two form controls.
 * @param control - The form control to validate.
 */
export const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    if (password && confirmPassword && password.value.trim() !== confirmPassword.value.trim()) {
        return { passwordMismatch: true };
    }
    return null;
};

/**
 * Filters out empty, null, or undefined values from an object.
 * @param data - The object to filter.
 */
export function filteredValue(data: any): any {
    return Object.fromEntries(Object.entries(data).filter(([_, value]) => value !== '' && value !== null && value !== undefined));
}

/**
 * Converts a timestamp to a formatted filename string.
 * @param t - The timestamp to convert (can be Date object or timestamp)
 * @returns A string in the format 'DD-MM-YYYY_HHhMMmSSs'
 * @example
 * timeToName(new Date()) // Returns something like '24-03-2023_14h12m55s'
 */

export const timeToName = (t: any) => {
    let a = new Date(t).toString().split(/\s/);
    let b =
        a[2] +
        '/' +
        {
            Jan: '01',
            Feb: '02',
            Mar: '03',
            Apr: '04',
            May: '05',
            Jun: '06',
            Jul: '07',
            Aug: '08',
            Sep: '09',
            Oct: '10',
            Nov: '11',
            Dec: '12'
        }[a[1]] +
        '/' +
        a[3] +
        ' ' +
        a[4];

    // '24/03/2023 14:12:55'
    let b1 = b.split(' ')[0];
    let b11 = b1.replace(/\//g, '-');

    let b2 = b.split(' ')[1];
    let b21 = b2.split(':');
    let b211 = b21[0] + 'h' + b21[1] + 'm' + b21[2] + 's';

    return b11 + '_' + b211;
};

export function fileSizeRound(bytes: number): string {
    if (isNaN(bytes) || bytes === 0) return '0 Bytes';

    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
}
