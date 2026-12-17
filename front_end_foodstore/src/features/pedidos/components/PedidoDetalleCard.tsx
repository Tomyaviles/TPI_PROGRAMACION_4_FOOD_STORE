import { useState } from 'react';
import { BadgeEstado } from '../../../shared/ui/BadgeEstado';
import { Button } from '../../../shared/ui/Button';
import { useCancelarPedido } from '../hooks/usePedidos';
import { handleApiError } from '../../../shared/api/handleApiError';
import type { PedidoRead } from '../types/pedido.types';

export function PedidoDetalleCard({ pedido }: { pedido: PedidoRead }) {
  const cancelarMutation = useCancelarPedido();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCancelar = async () => {
    setErrorMsg(null);
    try {
      await cancelarMutation.mutateAsync(pedido.id);
    } catch (error) {
      setErrorMsg(handleApiError(error, 'No se pudo cancelar el pedido'));
    }
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <span className="text-sm font-bold text-slate-900">Pedido #{pedido.id}</span>
          <span className="ml-3 text-xs text-slate-500">
            {new Date(pedido.created_at).toLocaleString('es-AR')}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <BadgeEstado estado={pedido.estado} />
          {pedido.estado === 'PENDIENTE' && (
            <Button
              variant="danger"
              isLoading={cancelarMutation.isPending}
              onClick={() => void handleCancelar()}
              className="px-3 py-1.5 text-xs"
            >
              Cancelar pedido
            </Button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-slate-600 sm:grid-cols-2">
        <p>
          <strong className="text-slate-800">Entrega:</strong> {pedido.direccion_entrega}
        </p>
        <p>
          <strong className="text-slate-800">Pago:</strong> {pedido.forma_pago}
        </p>
        {pedido.notas && (
          <p className="sm:col-span-2">
            <strong className="text-slate-800">Notas:</strong> {pedido.notas}
          </p>
        )}
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="py-1.5">Producto</th>
              <th className="py-1.5 text-right">Precio unit.</th>
              <th className="py-1.5 text-right">Cant.</th>
              <th className="py-1.5 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pedido.items.map((linea, idx) => (
              <tr key={linea.id ?? `${pedido.id}-${linea.producto_id}-${idx}`}>
                <td className="py-2 font-medium text-slate-800">{linea.nombre_producto}</td>
                <td className="py-2 text-right text-slate-600">
                  ${linea.precio_unitario.toLocaleString('es-AR')}
                </td>
                <td className="py-2 text-right text-slate-600">{linea.cantidad}</td>
                <td className="py-2 text-right font-semibold text-slate-800">
                  ${linea.subtotal.toLocaleString('es-AR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex justify-end border-t border-slate-100 pt-3 text-sm font-extrabold text-slate-900">
        Total: ${pedido.total.toLocaleString('es-AR')}
      </div>
    </article>
  );
}