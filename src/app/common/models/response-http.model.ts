export class ResponseModel {
    responseCode?: string;
    message?: string;
    data?: {
        [key: string]: any;
    };
}
