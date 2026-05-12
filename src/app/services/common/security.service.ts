import { Injectable } from '@angular/core';
import CryptoJS from 'crypto-js';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class SecurityService {
    private readonly SECRET_KEY = `${environment.secretKey}`;

    encrypt(data: string): string {
        return CryptoJS.AES.encrypt(data, this.SECRET_KEY).toString();
    }

    decrypt(data: string): string {
        const bytes = CryptoJS.AES.decrypt(data, this.SECRET_KEY);
        return bytes.toString(CryptoJS.enc.Utf8);
    }
}
