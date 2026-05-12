import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { RequestHttp } from '@/common/models/request-http.model';
import { Observable } from 'rxjs';
import { HTTP_METHOD, KEY_STORE, LANGUAGES } from '../../config/constants';
import { SecurityService } from './security.service';

export class DataRequest {
    function: string;
    body: FormData | any;
    options?: any;
    requiresToken: boolean;

    constructor(data: Partial<DataRequest>) {
        this.function = data.function!;
        this.body = data.body!;
        this.options = data.options;
        this.requiresToken = data.requiresToken ?? true;
    }
}

@Injectable({
    providedIn: 'root'
})
export class HTTPService {
    private readonly API_URL = `${environment.apiUrl}`;

    constructor(
        private readonly http: HttpClient,
        private readonly securityService: SecurityService
    ) {}

    public get(data: DataRequest): Observable<any> {
        const request = this.createRequest(HTTP_METHOD.GET, data);
        return this.callAPI(request);
    }

    public post(data: DataRequest): Observable<any> {
        const request = this.createRequest(HTTP_METHOD.POST, data);
        return this.callAPI(request);
    }

    public put(data: DataRequest): Observable<any> {
        const request = this.createRequest(HTTP_METHOD.PUT, data);
        return this.callAPI(request);
    }

    public patch(data: DataRequest): Observable<any> {
        const request = this.createRequest(HTTP_METHOD.PATCH, data);
        return this.callAPI(request);
    }

    public delete(data: DataRequest): Observable<any> {
        const request = this.createRequest(HTTP_METHOD.DELETE, data);
        return this.callAPI(request);
    }

    private callAPI(request: RequestHttp): Observable<any> {
        if (!request.method) {
            throw new Error('Method is not specified in the request.');
        }
        const url = `${this.API_URL}/${request.function}`;
        const { method, body, options } = request;
        const methodMap: { [key: string]: (url: string, body?: any, options?: any) => Observable<any> } = {
            [HTTP_METHOD.POST]: (url, body, options) => this.http.post<any>(url, body, options),
            [HTTP_METHOD.PUT]: (url, body, options) => this.http.put<any>(url, body, options),
            [HTTP_METHOD.DELETE]: (url, body, options) => this.http.delete<any>(url, options),
            [HTTP_METHOD.GET]: (url, body, options) => this.http.get<any>(url, options),
            [HTTP_METHOD.PATCH]: (url, body, options) => this.http.patch<any>(url, body, options)
        };
        const apiCall = methodMap[method];
        if (apiCall) {
            return apiCall(url, body, options);
        } else {
            throw new Error(`Unsupported HTTP method: ${method}`);
        }
    }

    private createRequest(method: string, data: DataRequest): RequestHttp {
        data.options = this.setHeaders(data.options, data.requiresToken);
        return {
            function: data.function,
            method: method,
            body: data.body,
            options: data.options
        };
    }

    private setHeaders(options?: any, requiresToken?: boolean): any {
        if (!options) {
            options = {};
        }
        options.headers = options.headers ? options.headers : new HttpHeaders();
        const language = localStorage.getItem(KEY_STORE.LOCALIZATION) ?? LANGUAGES.DEFAULT_LANGUAGE;
        options.headers = options.headers.set('Accept-Language', language);
        if (requiresToken) {
            const token = this.securityService.decrypt(localStorage.getItem(KEY_STORE.TOKEN) ?? '');
            if (token) {
                options.headers = options.headers.set('Authorization', `Bearer ${token}`);
            }
        }
        return options;
    }
}
