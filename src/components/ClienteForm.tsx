import {
    useState,
    type FormEvent,
} from 'react';

import { crearCliente } from '../services/api';
import type {
    ClienteResponse,
    CreateClienteRequest,
} from '../types/api';

const initialForm: CreateClienteRequest = {
    nombre: '',
    identificacion: '',
    telefono: '',
    email: '',
};

export function ClienteForm() {
    const [form, setForm] =
        useState<CreateClienteRequest>(initialForm);

    const [cliente, setCliente] =
        useState<ClienteResponse | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    function updateField(
        field: keyof CreateClienteRequest,
        value: string,
    ): void {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ): Promise<void> {
        event.preventDefault();

        setLoading(true);
        setError('');
        setMessage('');
        setCliente(null);

        try {
            const response = await crearCliente(form);

            setCliente(response.data);
            setMessage(response.message);
            setForm(initialForm);
        } catch (currentError) {
            setError(
                currentError instanceof Error
                    ? currentError.message
                    : 'No se pudo crear el cliente',
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    Paso 1
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Crear cliente
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Registra al titular de la inversión.
                </p>
            </div>

            <form
                className="space-y-4"
                onSubmit={handleSubmit}
            >
                <Input
                    label="Nombre"
                    value={form.nombre}
                    onChange={(value) =>
                        updateField('nombre', value)
                    }
                />

                <Input
                    label="Identificación"
                    value={form.identificacion}
                    onChange={(value) =>
                        updateField('identificacion', value)
                    }
                />

                <Input
                    label="Teléfono"
                    type="tel"
                    value={form.telefono}
                    onChange={(value) =>
                        updateField('telefono', value)
                    }
                />

                <Input
                    label="Correo electrónico"
                    type="email"
                    value={form.email}
                    onChange={(value) =>
                        updateField('email', value)
                    }
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading
                        ? 'Guardando...'
                        : 'Crear cliente'}
                </button>
            </form>

            {error && (
                <Alert type="error" message={error} />
            )}

            {message && cliente && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                    <p className="font-semibold">{message}</p>
                    <p className="mt-1">
                        ID generado: {cliente.id}
                    </p>
                </div>
            )}
        </section>
    );
}

interface InputProps {
    label: string;
    value: string;
    type?: string;
    onChange: (value: string) => void;
}

function Input({
    label,
    value,
    type = 'text',
    onChange,
}: InputProps) {
    return (
        <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
                {label}
            </span>

            <input
                required
                type={type}
                value={value}
                onChange={(event) =>
                    onChange(event.target.value)
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
        </label>
    );
}

function Alert({
    type,
    message,
}: {
    type: 'error';
    message: string;
}) {
    return (
        <div
            className={`mt-5 rounded-xl border p-4 text-sm ${type === 'error'
                    ? 'border-red-200 bg-red-50 text-red-700'
                    : ''
                }`}
        >
            {message}
        </div>
    );
}