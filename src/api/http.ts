import { API_URLS } from "./endpoints";

type HttpHeaders = Record<string, string>;

interface RequestOptions {
    headers?: HttpHeaders;
    params?: Record<string, any>;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
    success?: boolean;
}

export type ServiceType = keyof typeof API_URLS;

async function request<T>(
    service: ServiceType,
    method: string,
    path: string,
    body?: unknown,
    options?: RequestOptions,
): Promise<ApiResponse<T>> {
    const baseUrl = API_URLS[service];
    const url = `${baseUrl}${path}`;

    const isFormData = body instanceof FormData;

    const headers: HttpHeaders = {
        "Accept": "application/json",
        ...options?.headers,
    };

    if (!isFormData && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
    }

    const config: RequestInit = {
        method,
        headers,
        credentials: "include",
        body: isFormData
            ? (body as FormData)
            : body !== undefined
                ? JSON.stringify(body)
                : undefined,
    };

    try {
        const response = await fetch(url, config);

        if (!response.ok) {
            const errorBody = await response.json().catch(() => null);

            // Captura erros de validação específicos do Laravel (Campos incorretos/ausentes)
            if (response.status === 422 && errorBody?.errors) {
                const validationMessages = Object.values(errorBody.errors)
                    .flat()
                    .join(", ");
                throw new Error(validationMessages || "Dados inválidos enviados para o servidor.");
            }

            const errorMessage =
                errorBody?.message ||
                errorBody?.error ||
                "Não foi possível processar a sua solicitação no momento";

            if (response.status === 401) {
                throw new Error(
                    errorBody?.message ||
                    errorBody?.error ||
                    "A sua sessão expirou. Por favor, faça login novamente",
                );
            }

            if (response.status === 403) {
                throw new Error(
                    errorBody?.message ||
                    errorBody?.error ||
                    "Você não tem permissão para realizar esta ação",
                );
            }

            if (response.status >= 500) {
                throw new Error(
                    "O sistema está temporariamente indisponível. Tente novamente mais tarde",
                );
            }

            throw new Error(errorMessage);
        }

        const data: ApiResponse<T> = await response.json();
        return data;
    } catch (error) {
        if (error instanceof Error) {
            if (
                error.message.includes("fetch") ||
                error.message.includes("NetworkError") ||
                error.message.includes("Failed to fetch")
            ) {
                throw new Error(
                    "Parece que está sem internet ou o servidor está offline",
                );
            }
            throw error;
        }

        throw new Error("Ocorreu um erro inesperado. Verifique a sua conexão");
    }
}

const buildUrlWithParams = (
    path: string,
    params?: Record<string, any>,
): string => {
    if (!params) return path;

    const queryParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            queryParams.append(key, value.toString());
        }
    });

    const queryString = queryParams.toString();

    return queryString ? `${path}?${queryString}` : path;
};

export const http = {
    get<T>(service: ServiceType, path: string, options?: RequestOptions): Promise<ApiResponse<T>> {
        const url = buildUrlWithParams(path, options?.params);
        return request<T>(service, "GET", url, undefined, options);
    },

    post<T, B = unknown>(
        service: ServiceType,
        path: string,
        body: B,
        options?: RequestOptions,
    ): Promise<ApiResponse<T>> {
        const url = buildUrlWithParams(path, options?.params);
        return request<T>(service, "POST", url, body, options);
    },

    put<T, B = unknown>(
        service: ServiceType,
        path: string,
        body: B,
        options?: RequestOptions,
    ): Promise<ApiResponse<T>> {
        const url = buildUrlWithParams(path, options?.params);
        return request<T>(service, "PUT", url, body, options);
    },

    patch<T, B = unknown>(
        service: ServiceType,
        path: string,
        body?: B | null,
        options?: RequestOptions,
    ): Promise<ApiResponse<T>> {
        const url = buildUrlWithParams(path, options?.params);
        return request<T>(service, "PATCH", url, body, options);
    },

    delete<T>(service: ServiceType, path: string, options?: RequestOptions): Promise<ApiResponse<T>> {
        const url = buildUrlWithParams(path, options?.params);
        return request<T>(service, "DELETE", url, undefined, options);
    },
};