export interface IResponse {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
    statusCode: number;
}
export declare function response(success: boolean, message: string, data?: any, error?: any, statusCode?: number): IResponse;
