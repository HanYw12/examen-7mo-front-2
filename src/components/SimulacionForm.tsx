import {
    useState,
    type FormEvent,
} from 'react';

import { simularInversion } from '../services/api';
import type {
    SimulacionResponse,
    SimularInversionRequest,
} from '../types/api';

const initialForm: SimularInversionRequest = {
    capital: 10000,
    plazo: 365,
    tasa: 8.5,
};

export function SimulacionForm() {
    const [form, setForm] =
        useState<SimularInversionRequest>(initialForm);

    const [resultado, setResultado] =
        useState<SimulacionResponse | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    function updateNumber(
        field: keyof SimularInversionRequest,
        value: string,
    ): void {
        setForm((current) => ({
            ...current,
            [field]: Number(value),
        }));
    }

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ): Promise<void> {
        event.preventDefault();

        setLoading(true);
        setError('');
        setResultado(null);

        try {
            const response =
                await simularInversion(form);

            setResultado(response.data);
        } catch (currentError) {
            setError(
                currentError instanceof Error
                    ? currentError.message
                    : 'No se pudo realizar la simulación',
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="mb-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">
                    Paso 2
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Simular inversión
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Consulta el rendimiento antes de guardar.
                </p>
            </div>

            <form
                className="grid gap-4 sm:grid-cols-3"
                onSubmit={handleSubmit}
            >
                <NumberInput
                    label="Capital"
                    value={form.capital}
                    min={1}
                    step="0.01"
                    onChange={(value) =>
                        updateNumber('capital', value)
                    }
                />

                <NumberInput
                    label="Plazo en días"
                    value={form.plazo}
                    min={1}
                    step="1"
                    onChange={(value) =>
                        updateNumber('plazo', value)
                    }
                />

                <NumberInput
                    label="Tasa anual (%)"
                    value={form.tasa}
                    min={0.01}
                    step="0.01"
                    onChange={(value) =>
                        updateNumber('tasa', value)
                    }
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60 sm:col-span-3"
                >
                    {loading
                        ? 'Calculando...'
                        : 'Simular inversión'}
                </button>
            </form>

            {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {resultado && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <ResultCard
                        label="Interés bruto"
                        value={resultado.interesBruto}
                    />

                    <ResultCard
                        label="Retención"
                        value={resultado.retencion}
                    />

                    <ResultCard
                        label="Interés neto"
                        value={resultado.interesNeto}
                    />

                    <ResultCard
                        label="Monto final"
                        value={resultado.montoFinal}
                        highlight
                    />
                </div>
            )}
        </section>
    );
}

interface NumberInputProps {
    label: string;
    value: number;
    min: number;
    step: string;
    onChange: (value: string) => void;
}

function NumberInput({
    label,
    value,
    min,
    step,
    onChange,
}: NumberInputProps) {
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
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
            />
        </label>
    );
}

function ResultCard({
    label,
    value,
    highlight = false,
}: {
    label: string;
    value: number;
    highlight?: boolean;
}) {
    return (
        <div
            className={`rounded-xl border p-4 ${highlight
                    ? 'border-violet-200 bg-violet-50'
                    : 'border-slate-200 bg-slate-50'
                }`}
        >
            <p className="text-sm text-slate-500">
                {label}
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
                {new Intl.NumberFormat('es-EC', {
                    style: 'currency',
                    currency: 'USD',
                }).format(value)}
            </p>
        </div>
    );
}