import axios from "axios";

export const TOKEN_KEY = "token";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface ApiErrorBody {
  error?: {
    message?: string;
  };
}

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) {
      return "Sunucuya ulaşılamadı. Backend çalışıyor mu?";
    }
    const { status, data } = err.response;
    if (status === 401) return "Giriş yapmalısınız.";
    if (status === 403) return "Bu etkinlik size ait değil.";
    if (status === 404) return "Kayıt bulunamadı.";
    const serverMessage = (data as ApiErrorBody | undefined)?.error?.message;
    if (serverMessage) return serverMessage;
    return "İstek başarısız oldu.";
  }
  if (err instanceof Error) return err.message;
  return "Beklenmeyen bir hata oluştu.";
}
