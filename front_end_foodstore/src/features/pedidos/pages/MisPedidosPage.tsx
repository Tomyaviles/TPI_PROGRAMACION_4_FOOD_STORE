import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePedidos } from '../hooks/usePedidos';
import { PedidoDetalleCard } from '../components/PedidoDetalleCard';
import { EstadoVacio } from '../../../shared/components/EstadoVacio';
import { EstadoError } from '../../../shared/components/EstadoError';
import { Paginacion } from '../../../shared/components/Paginacion';
import { Button } from '../../../shared/ui/Button';
import { handleApiError } from '../../../shared/api/handleApiError';

const LIMIT = 5;

export function MisPedidosPage() {
  const [page, setPage] = useState(0);
  const { data, isLoading, isError, error, refetch } = usePedidos({
    skip: page * LIMIT,
    limit: LIMIT,
  });

  const pedidosList = Array.isArray(data?.items) ? data.items : [];
  const totalPedidos = typeof data?.total === 'number' ? data.total : pedidosList.length;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mis pedidos</h1>
          <p className="text-sm text-slate-500">
            Consultá el estado de tus compras o cancelá pedidos pendientes.
          </p>
        </div>
        <Link to="/">
          <Button variant="secondary">Nuevo pedido</Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : isError ? (
        <EstadoError
          mensaje={handleApiError(error, 'No se pudieron cargar tus pedidos')}
          onReintentar={() => void refetch()}
        />
      ) : pedidosList.length === 0 ? (
        <EstadoVacio
          titulo="Todavía no hiciste pedidos"
          descripcion="Cuando confirmes una compra desde el carrito aparecerá acá."
        />
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {pedidosList.map((pedido) => (
              <PedidoDetalleCard key={pedido.id} pedido={pedido} />
            ))}
          </div>
          <Paginacion
            page={page}
            limit={LIMIT}
            total={totalPedidos}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}