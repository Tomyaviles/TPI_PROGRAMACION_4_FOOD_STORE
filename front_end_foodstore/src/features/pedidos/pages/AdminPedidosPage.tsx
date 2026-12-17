import { useState } from 'react';
import { usePedidos, useCambiarEstadoPedido } from '../hooks/usePedidos';
import { BadgeEstado, type EstadoPedido } from '../../../shared/ui/BadgeEstado';
import { Button } from '../../../shared/ui/Button';
import { EstadoError } from '../../../shared/components/EstadoError';
import { EstadoVacio } from '../../../shared/components/EstadoVacio';
import { Paginacion } from '../../../shared/components/Paginacion';
import { handleApiError } from '../../../shared/api/handleApiError';

const ESTADOS: EstadoPedido[] = ['PENDIENTE', 'EN_PREPARACION', 'ENTREGADO', 'CANCELADO'];
const LIMIT = 10;

export function AdminPedidosPage() {
  const [estadoFiltro, setEstadoFiltro] = useState<EstadoPedido | undefined>(undefined);
  const [page, setPage] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = usePedidos({
    skip: page * LIMIT,
    limit: LIMIT,
    estado: estadoFiltro,
  });
  const cambiarEstadoMutation = useCambiarEstadoPedido();

  const pedidos = Array.isArray(data?.items) ? data.items : [];
  const total = typeof data?.total === 'number' ? data.total : pedidos.length;

  const handleTransicion = async (id: number, nuevoEstado: EstadoPedido) => {
    setErrorMsg(null);
    try {
      await cambiarEstadoMutation.mutateAsync({ id, estado: nuevoEstado });
    } catch (err) {
      setErrorMsg(handleApiError(err, 'No se pudo cambiar el estado del pedido'));
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestión de pedidos</h1>
          <p className="text-sm text-slate-500">Avanzá o cancelá pedidos según su estado.</p>
        </div>

        <select
          value={estadoFiltro ?? ''}
          onChange={(e) => {
            setEstadoFiltro(e.target.value ? (e.target.value as EstadoPedido) : undefined);
            setPage(0);
          }}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Todos los estados</option>
          {ESTADOS.map((est) => (
            <option key={est} value={est}>
              {est}
            </option>
          ))}
        </select>
      </div>

      {errorMsg && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-slate-500">Cargando pedidos...</p>
      ) : isError ? (
        <EstadoError
          mensaje={handleApiError(error, 'Error al cargar pedidos')}
          onReintentar={() => void refetch()}
        />
      ) : pedidos.length === 0 ? (
        <EstadoVacio titulo="No hay pedidos" descripcion="No se encontraron pedidos con este filtro." />
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Usuario</th>
                  <th className="px-4 py-3">Pago</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pedidos.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">#{p.id}</td>
                    <td className="px-4 py-3">User #{p.usuario_id}</td>
                    <td className="px-4 py-3">{p.forma_pago}</td>
                    <td className="px-4 py-3 font-bold">
                      ${p.total.toLocaleString('es-AR')}
                    </td>
                    <td className="px-4 py-3">
                      <BadgeEstado estado={p.estado} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {p.estado === 'PENDIENTE' && (
                          <>
                            <Button
                              className="px-2.5 py-1 text-xs"
                              onClick={() => void handleTransicion(p.id, 'EN_PREPARACION')}
                            >
                              Preparar
                            </Button>
                            <Button
                              variant="danger"
                              className="px-2.5 py-1 text-xs"
                              onClick={() => void handleTransicion(p.id, 'CANCELADO')}
                            >
                              Cancelar
                            </Button>
                          </>
                        )}
                        {p.estado === 'EN_PREPARACION' && (
                          <>
                            <Button
                              className="px-2.5 py-1 text-xs"
                              onClick={() => void handleTransicion(p.id, 'ENTREGADO')}
                            >
                              Entregar
                            </Button>
                            <Button
                              variant="danger"
                              className="px-2.5 py-1 text-xs"
                              onClick={() => void handleTransicion(p.id, 'CANCELADO')}
                            >
                              Cancelar
                            </Button>
                          </>
                        )}
                        {(p.estado === 'ENTREGADO' || p.estado === 'CANCELADO') && (
                          <span className="text-xs text-slate-400">Estado final</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Paginacion page={page} limit={LIMIT} total={total} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}