import {
    useState,
    type FormEvent,
} from 'react';

import { crearInversion } from '../services/api';
import type {
    CreateInversionRequest,
    InversionResponse,
} from '../types/api';

function getCurrentDate(): string {
    return new Date().toISOString().slice(0, 10);
}

const initialForm: CreateInversionRequest = {
    clienteId: 1,
    capital: 10000,
    plazo: 365,
    tasa: 8.5,
    renovacion: false,
    fechaInicio: getCurrentDate(),
};

export function InversionForm() {
    const [form, setForm] =
        useState<CreateInversionRequest>(initialForm);

    const [inversion, setInversion] =
        useState<InversionResponse | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    function updateField<K extends keyof CreateInversionRequest>(
        field: K,
        value: CreateInversionRequest[K],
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
        setInversion(null);

        try {
            const response = await crearInversion(form);

            setMessage(response.message);
            setInversion(response.data);
        } catch (currentError) {
            setError(
                currentError instanceof Error
                    ? currentError.message
                    : 'No se pudo crear la inversión',
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
                    Paso 3
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Crear inversión
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Guarda la inversión para un cliente existente.
                </p>
            </div>

            <form
                className="grid gap-4 md:grid-cols-2"
                onSubmit={handleSubmit}
            >
                <NumberField
                    label="ID del cliente"
                    value={form.clienteId}
                    min={1}
                    step="1"
                    onChange={(value) =>
                        updateField(
                            'clienteId',
                            Number(value),
                        )
                    }
                />

                <NumberField
                    label="Capital"
                    value={form.capital}
                    min={1}
                    step="0.01"
                    onChange={(value) =>
                        updateField(
                            'capital',
                            Number(value),
                        )
                    }
                />

                <NumberField
                    label="Plazo en días"
                    value={form.plazo}
                    min={1}
                    step="1"
                    onChange={(value) =>
                        updateField(
                            'plazo',
                            Number(value),
                        )
                    }
                />

                <NumberField
                    label="Tasa anual (%)"
                    value={form.tasa}
                    min={0.01}
                    step="0.01"
                    onChange={(value) =>
                        updateField(
                            'tasa',
                            Number(value),
                        )
                    }
                />

                <label>
                    <span className="mb-1.5 block text-sm font-medium text-slate-700">
                        Fecha de inicio
                    </span>

                    <input
                        required
                        type="date"
                        value={form.fechaInicio}
                        onChange={(event) =>
                            updateField(
                                'fechaInicio',
                                event.target.value,
                            )
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    />
                </label>

                <label className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
                    <input
                        type="checkbox"
                        checked={form.renovacion}
                        onChange={(event) =>
                            updateField(
                                'renovacion',
                                event.target.checked,
                            )
                        }
                        className="h-5 w-5"
                    />

                    <span className="text-sm font-medium text-slate-700">
                        Renovación automática
                    </span>
                </label>

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60 md:col-span-2"
                >
                    {loading
                        ? 'Guardando...'
                        : 'Crear inversión'}
                </button>
            </form>

            {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {message && inversion && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                    <p className="font-semibold">{message}</p>
                    <p className="mt-1">
                        Inversión #{inversion.id} creada.
                    </p>
                    <p>
                        Interés neto: {inversion.interesNeto}
                    </p>
                </div>
            )}
        </section>
    );
}

function NumberField({
    label,
    value,
    min,
    step,
    onChange,
}: {
    label: string;
    value: number;
    min: number;
    step: string;
    onChange: (value: string) => void;
}) {
    return (
        <label>
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
                {label}
            </span>

            <input
                required
                type="number"
                value={value}
                min={min}
                step={step}
                onChange={(event) =>
                    onChange(event.target.value)
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />
        </label>
    );
}