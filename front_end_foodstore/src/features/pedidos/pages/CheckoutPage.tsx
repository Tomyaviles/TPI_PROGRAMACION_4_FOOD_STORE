import { Link } from 'react-router-dom';
import { useCartStore } from '../../../store/cartStore';
import { CheckoutForm } from '../components/CheckoutForm';
import { EstadoVacio } from '../../../shared/components/EstadoVacio';
import { Button } from '../../../shared/ui/Button';

export function CheckoutPage() {
  const { items, total } = useCartStore();
  const totalPedido = total();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <EstadoVacio
          titulo="No hay productos para confirmar"
          descripcion="Agregá productos al carrito antes de ir al checkout."
        />
        <div className="mt-6 text-center">
          <Link to="/">
            <Button>Volver al catálogo</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Confirmar pedido</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CheckoutForm />
        </div>

        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Detalle de productos</h2>
          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            {items.map((item) => (
              <li key={item.producto_id} className="flex justify-between py-2">
                <span className="text-slate-700">
                  {item.cantidad}x {item.nombre}
                </span>
                <span className="font-semibold text-slate-900">
                  ${(item.precio_unitario * item.cantidad).toLocaleString('es-AR')}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-base font-extrabold text-slate-900">
            <span>Total a pagar</span>
            <span>${totalPedido.toLocaleString('es-AR')}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}