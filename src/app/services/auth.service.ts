import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserModel } from '../common/models/user.model';
import { DataRequest, HTTPService } from './common/http.service';
import { KEY_STORE } from '../config/constants';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    currentUser: Observable<UserModel>;
    currentUserSubject: BehaviorSubject<any>;

    constructor(
        private readonly httpService: HTTPService,
        private readonly router: Router
    ) {
        this.currentUserSubject = new BehaviorSubject<any>(undefined);
        this.currentUser = this.currentUserSubject.asObservable();
    }

    login(body: any): Observable<any> {
        return this.httpService.post(
            new DataRequest({
                function: 'auth/v1/login',
                body: body
            })
        );
    }

    register(body: any): Observable<any> {
        return this.httpService.post(
            new DataRequest({
                function: 'sign-up',
                body: body
            })
        );
    }

    logout() {
        this.clearLocalStorage();
        this.currentUserSubject.next(null);
        window.location.reload();
    }

    clearLocalStorage(): void {
        localStorage.removeItem(KEY_STORE.TOKEN);
        localStorage.removeItem(KEY_STORE.ACCOUNT);
        localStorage.removeItem(KEY_STORE.ROLE_CODE);
        localStorage.removeItem(KEY_STORE.MENU);
        localStorage.removeItem(KEY_STORE.FULL_NAME);
    }
}
