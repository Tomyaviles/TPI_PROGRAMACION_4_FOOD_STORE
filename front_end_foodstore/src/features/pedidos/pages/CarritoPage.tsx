import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../../store/cartStore';
import { Button } from '../../../shared/ui/Button';
import { EstadoVacio } from '../../../shared/components/EstadoVacio';

export function CarritoPage() {
  const { items, cambiarCantidad, quitar, vaciar, total } = useCartStore();
  const totalPedido = total();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <EstadoVacio
          titulo="Tu carrito está vacío"
          descripcion="Explorá el catálogo y agregá productos para armar tu pedido."
        />
        <div className="mt-6 text-center">
          <Link to="/">
            <Button>Ir al catálogo</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tu Carrito</h1>
          <p className="text-sm text-slate-500">Revisá las cantidades antes de confirmar.</p>
        </div>
        <Button variant="ghost" onClick={vaciar} className="text-red-600 hover:bg-red-50">
          Vaciar carrito
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {items.map((item) => {
            const subtotal = item.precio_unitario * item.cantidad;
            return (
              <div
                key={item.producto_id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h2 className="text-base font-bold text-slate-900">{item.nombre}</h2>
                  <p className="text-sm text-slate-500">
                    Unitario: ${item.precio_unitario.toLocaleString('es-AR')}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center rounded-lg border border-slate-300">
                    <button
                      type="button"
                      onClick={() => cambiarCantidad(item.producto_id, item.cantidad - 1)}
                      className="p-2 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      aria-label="Restar unidad"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold">
                      {item.cantidad}
                    </span>
                    <button
                      type="button"
                      disabled={item.cantidad >= item.stock_disponible}
                      onClick={() => cambiarCantidad(item.producto_id, item.cantidad + 1)}
                      className="p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      aria-label="Sumar unidad"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="min-w-24 text-right font-bold text-slate-900">
                    ${subtotal.toLocaleString('es-AR')}
                  </div>

                  <button
                    type="button"
                    onClick={() => quitar(item.producto_id)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    aria-label="Quitar producto"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">Resumen del carrito</h2>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-base font-extrabold text-slate-900">
            <span>Total</span>
            <span>${totalPedido.toLocaleString('es-AR')}</span>
          </div>

          <Link to="/checkout" className="mt-6 block">
            <Button className="w-full">
              <span>Continuar compra</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </aside>
      </div>
    </div>
  );
}