import { useResumenPedidos } from '../hooks/usePedidos';
import { EstadoError } from '../../../shared/components/EstadoError';
import { handleApiError } from '../../../shared/api/handleApiError';

export function AdminResumenPage() {
  const { data, isLoading, isError, error, refetch } = useResumenPedidos();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white"
          />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <EstadoError
        mensaje={handleApiError(error, 'No se pudo cargar el resumen')}
        onReintentar={() => void refetch()}
      />
    );
  }

  const cards = [
    { label: 'Pendientes', value: data.pendientes, tone: 'text-amber-600' },
    { label: 'En preparación', value: data.en_preparacion, tone: 'text-blue-600' },
    { label: 'Entregados', value: data.entregados, tone: 'text-emerald-600' },
    { label: 'Cancelados', value: data.cancelados, tone: 'text-red-600' },
    { label: 'Pedidos hoy', value: data.pedidos_hoy, tone: 'text-slate-900' },
    {
      label: 'Ingresos entregados',
      value: `$${data.ingresos_entregados.toLocaleString('es-AR')}`,
      tone: 'text-orange-600',
    },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Resumen del negocio</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {card.label}
            </p>
            <p className={`mt-2 text-3xl font-extrabold ${card.tone}`}>{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}