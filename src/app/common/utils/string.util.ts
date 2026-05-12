import { AbstractControl, ValidatorFn } from '@angular/forms';

/**
 * Converts the first letter of a string to uppercase.
 * @param str - The string to convert.
 * @returns The string with the first letter in uppercase.
 */
export function uppercaseFirstLetter(str: string) {
    if (!str || str.length === 0) {
        return str;
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Converts the first letter of each word in a string to uppercase.
 * @param str - The string to convert.
 * @returns The string with the first letter of each word in uppercase.
 */
export function uppercaseAllFirstLetters(str: string) {
    if (!str || str.length === 0) {
        return str;
    }
    let words = str.split(/\s+/);
    let result = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1));
    return result.join(' ');
}

/**
 * Validates a string to check if it contains only whitespace characters.
 */
export function noWhitespaceValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
        if (typeof control.value === 'string') {
            if (control.value.trim() === '') {
                return { whitespace: true };
            }
        } else if (typeof control.value === 'object' && control.value !== null) {
            if (control.value.label && control.value.label.trim() === '') {
                return { whitespace: true };
            }
        }
        return null;
    };
}
