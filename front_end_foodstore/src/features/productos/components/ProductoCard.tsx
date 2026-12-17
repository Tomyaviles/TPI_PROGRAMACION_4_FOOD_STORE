import { ShoppingCart } from 'lucide-react';
import type { Producto } from '../types/producto.types';
import { useCartStore } from '../../../store/cartStore';
import { Button } from '../../../shared/ui/Button';

export function ProductoCard({ producto }: { producto: Producto }) {
  const agregar = useCartStore((state) => state.agregar);
  const itemEnCarrito = useCartStore((state) =>
    state.items.find((i) => i.producto_id === producto.id)
  );

  const sinStock = !producto.disponible || producto.stock <= 0;
  const limiteAlcanzado = (itemEnCarrito?.cantidad ?? 0) >= producto.stock;

  const handleAgregar = () => {
    agregar({
      producto_id: producto.id,
      nombre: producto.nombre,
      precio_unitario: producto.precio_base,
      stock_disponible: producto.stock,
    });
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md">
      <div className="relative h-44 w-full bg-slate-100">
        {producto.imagen_url ? (
          <img
            src={producto.imagen_url}
            alt={producto.nombre}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">
            Sin imagen
          </div>
        )}
        {producto.categoria && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-slate-700 shadow-xs">
            {producto.categoria.nombre}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">{producto.nombre}</h2>
          {producto.descripcion && (
            <p className="mt-1 line-clamp-2 text-xs text-slate-500">{producto.descripcion}</p>
          )}
        </div>

        <div className="mt-4">
          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-lg font-extrabold text-slate-900">
              ${producto.precio_base.toLocaleString('es-AR')}
            </span>
            <span className="text-xs text-slate-500">
              {sinStock ? 'Sin stock' : `Stock: ${producto.stock}`}
            </span>
          </div>

          <Button
            onClick={handleAgregar}
            disabled={sinStock || limiteAlcanzado}
            className="w-full"
          >
            <ShoppingCart className="h-4 w-4" />
            {sinStock
              ? 'No disponible'
              : limiteAlcanzado
                ? 'Stock máximo en carrito'
                : 'Agregar al carrito'}
          </Button>
        </div>
      </div>
    </article>
  );
}