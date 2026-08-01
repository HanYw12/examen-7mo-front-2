import { ClienteForm } from './components/ClienteForm';
import { InversionForm } from './components/InversionForm';
import { SimulacionForm } from './components/SimulacionForm';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-100">
      <header className="bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-blue-400">
            Sistema de pólizas
          </p>

          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Clientes e inversiones
          </h1>

          <p className="mt-3 max-w-2xl text-slate-300">
            Registra clientes, simula rendimientos y
            crea nuevas inversiones.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
        <ClienteForm />
        <SimulacionForm />
        <InversionForm />
      </div>
    </main>
  );
}