import type {
    ApiResponse,
    ClienteResponse,
    CreateClienteRequest,
    CreateInversionRequest,
    InversionResponse,
    SimulacionResponse,
    SimularInversionRequest,
} from '../types/api';

const API_URL =
    import.meta.env.VITE_API_URL ??
    'http://localhost:3000/api';

async function request<T>(
    endpoint: string,
    options: RequestInit,
): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    const body = await response.json().catch(() => null);

    if (!response.ok) {
        const message =
            body?.message ??
            body?.error ??
            'No se pudo completar la solicitud';

        throw new Error(message);
    }

    return body as T;
}

export function crearCliente(
    data: CreateClienteRequest,
): Promise<ApiResponse<ClienteResponse>> {
    return request('/clientes', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export function simularInversion(
    data: SimularInversionRequest,
): Promise<ApiResponse<SimulacionResponse>> {
    return request('/inversiones/simular', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export function crearInversion(
    data: CreateInversionRequest,
): Promise<ApiResponse<InversionResponse>> {
    return request('/inversiones', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}