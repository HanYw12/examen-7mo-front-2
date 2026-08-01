export interface CreateClienteRequest {
    nombre: string;
    identificacion: string;
    telefono: string;
    email: string;
}

export interface ClienteResponse extends CreateClienteRequest {
    id: number;
}

export interface SimularInversionRequest {
    capital: number;
    plazo: number;
    tasa: number;
}

export interface SimulacionResponse {
    capital: number;
    plazo: number;
    tasa: number;
    interesBruto: number;
    retencion: number;
    interesNeto: number;
    montoFinal: number;
}

export interface CreateInversionRequest {
    clienteId: number;
    capital: number;
    plazo: number;
    tasa: number;
    renovacion: boolean;
    fechaInicio: string;
}

export interface InversionResponse {
    id: number;
    clienteId: number;
    capital: number;
    plazo: number;
    tasa: number;
    interesBruto: number;
    retencion: number;
    interesNeto: number;
    renovacion: boolean;
    fechaInicio: string;
    fechaFin: string;
}

export interface ApiResponse<T> {
    message: string;
    data: T;
}