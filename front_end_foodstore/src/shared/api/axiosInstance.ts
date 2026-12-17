import axios, { isAxiosError } from 'axios';

const baseURL =
  (import.meta.env.VITE_API_URL as string | undefined)?.trim() ||
  'http://localhost:8000/api/v1';

export const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

type UnauthorizedHandler = () => void;
let onUnauthorizedCallback: UnauthorizedHandler | null = null;

export function registerUnauthorizedHandler(handler: UnauthorizedHandler): void {
  onUnauthorizedCallback = handler;
}

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (isAxiosError<{ detail?: string }>(error) && error.response) {
      const status = error.response.status;
      const url = error.config?.url ?? '';
      const detail = error.response.data?.detail ?? '';

      const isAuthCheckOrLogin = url.includes('/auth/token') || url.includes('/auth/me');
      const isUnauthorized = status === 401 && !isAuthCheckOrLogin;
      const isDisabledAccount = status === 400 && detail === 'Cuenta de usuario desactivada';

      if ((isUnauthorized || isDisabledAccount) && onUnauthorizedCallback) {
        onUnauthorizedCallback();
      }
    }
    return Promise.reject(error);
  }
);