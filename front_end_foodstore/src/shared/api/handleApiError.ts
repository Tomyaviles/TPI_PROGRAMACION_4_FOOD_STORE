import { isAxiosError } from 'axios';


interface FastAPIValidationError{
    loc: (string | number)[];
    msg: string;
    type: string
}


interface FastAPIErrorResponse {
    detail?: string | FastAPIErrorResponse[]
}


export function handleApiError(error: unknown, fallback= 'Ocurrio un error inesperado'): string {
    if(isAxiosError<FastAPIErrorResponse>(error)){
        const detail = error.response?.data?.detail;
        if (typeof detail === 'string'){
            return detail
        }
        if (Array.isArray(detail) && detail.lenght > 0) {
            return detail.map((err) => err.msg).join('. ');
        }
        if(error.message){
            return error.message;
        }
        if(error instanceof Error){
            return error.message;
        }
        return fallback
    }
};
