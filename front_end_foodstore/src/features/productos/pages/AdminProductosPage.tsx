import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { useForm } from '@tanstack/react-form';
import { Plus, Pencil, Trash2, Boxes } from 'lucide-react';
import {
  useProductos,
  useCrearProducto,
  useActualizarProducto,
  useActualizarStockProducto,
  useEliminarProducto,
} from '../hooks/useProductos';
import { useCategorias } from '../../categorias/hooks/useCategorias';
import type { Producto } from '../types/producto.types';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { Modal } from '../../../shared/ui/Modal';
import { EstadoError } from '../../../shared/components/EstadoError';
import { handleApiError } from '../../../shared/api/handleApiError';

const columnHelper = createColumnHelper<Producto>();

function ProductoFormModal({
  open,
  initialData,
  onClose,
}: {
  open: boolean;
  initialData: Producto | null;
  onClose: () => void;
}) {
  const { data: categoriasData } = useCategorias();
  const categorias = Array.isArray(categoriasData) ? categoriasData : [];
  const crearMutation = useCrearProducto();
  const actualizarMutation = useActualizarProducto();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      nombre: initialData?.nombre ?? '',
      descripcion: initialData?.descripcion ?? '',
      categoria_id: initialData?.categoria_id ?? (categorias[0]?.id ?? 1),
      precio_base: initialData?.precio_base ?? 0,
      imagen_url: initialData?.imagen_url ?? '',
      stock: initialData?.stock ?? 0,
      disponible: initialData?.disponible ?? true,
    },
    onSubmit: async ({ value }) => {
      setFormError(null);
      try {
        const payload = {
          nombre: value.nombre.trim(),
          descripcion: value.descripcion.trim() ? value.descripcion.trim() : null,
          categoria_id: Number(value.categoria_id),
          precio_base: Number(value.precio_base),
          imagen_url: value.imagen_url.trim() ? value.imagen_url.trim() : null,
          stock: Number(value.stock),
          disponible: value.disponible,
        };
        if (initialData) {
          await actualizarMutation.mutateAsync({ id: initialData.id, payload });
        } else {
          await crearMutation.mutateAsync(payload);
        }
        onClose();
      } catch (error) {
        setFormError(handleApiError(error, 'Error al guardar producto'));
      }
    },
  });

  return (
    <Modal
      open={open}
      title={initialData ? 'Editar producto' : 'Nuevo producto'}
      onClose={onClose}
    >
      {formError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {formError}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void form.handleSubmit();
        }}
        className="flex flex-col gap-3.5"
      >
        <form.Field
          name="nombre"
          validators={{
            onChange: ({ value }) => (!value.trim() ? 'El nombre es obligatorio' : undefined),
          }}
        >
          {(field) => (
            <Input
              id={field.name}
              label="Nombre"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              error={field.state.meta.errors[0]}
            />
          )}
        </form.Field>

        <form.Field name="categoria_id">
          {(field) => (
            <div className="flex flex-col gap-1">
              <label htmlFor={field.name} className="text-sm font-medium text-slate-700">
                Categoría
              </label>
              <select
                id={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </div>
          )}
        </form.Field>

        <div className="grid grid-cols-2 gap-3">
          <form.Field
            name="precio_base"
            validators={{
              onChange: ({ value }) =>
                Number(value) < 0 ? 'El precio no puede ser negativo' : undefined,
            }}
          >
            {(field) => (
              <Input
                id={field.name}
                type="number"
                step="0.01"
                label="Precio base"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                error={field.state.meta.errors[0]}
              />
            )}
          </form.Field>

          <form.Field
            name="stock"
            validators={{
              onChange: ({ value }) =>
                Number(value) < 0 ? 'El stock no puede ser negativo' : undefined,
            }}
          >
            {(field) => (
              <Input
                id={field.name}
                type="number"
                label="Stock"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                error={field.state.meta.errors[0]}
              />
            )}
          </form.Field>
        </div>

        <form.Field name="imagen_url">
          {(field) => (
            <Input
              id={field.name}
              label="URL de imagen (opcional)"
              placeholder="https://..."
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          )}
        </form.Field>

        <form.Field name="descripcion">
          {(field) => (
            <Input
              id={field.name}
              label="Descripción (opcional)"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          )}
        </form.Field>

        <form.Field name="disponible">
          {(field) => (
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={field.state.value}
                onChange={(e) => field.handleChange(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300"
              />
              Disponible para la venta
            </label>
          )}
        </form.Field>

        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <form.Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" isLoading={isSubmitting}>
                Guardar
              </Button>
            )}
          </form.Subscribe>
        </div>
      </form>
    </Modal>
  );
}

function StockModal({
  producto,
  onClose,
}: {
  producto: Producto | null;
  onClose: () => void;
}) {
  const stockMutation = useActualizarStockProducto();
  const [stock, setStock] = useState(producto?.stock ?? 0);
  const [disponible, setDisponible] = useState(producto?.disponible ?? true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!producto) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      await stockMutation.mutateAsync({
        id: producto.id,
        payload: { stock: Number(stock), disponible },
      });
      onClose();
    } catch (err) {
      setErrorMsg(handleApiError(err, 'No se pudo actualizar el stock'));
    }
  };

  return (
    <Modal open={Boolean(producto)} title={`Stock: ${producto.nombre}`} onClose={onClose}>
      {errorMsg && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {errorMsg}
        </div>
      )}
      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
        <Input
          id="stock-input"
          type="number"
          label="Cantidad en stock"
          value={stock}
          onChange={(e) => setStock(Number(e.target.value))}
        />
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={disponible}
            onChange={(e) => setDisponible(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300"
          />
          Disponible
        </label>
        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={stockMutation.isPending}>
            Actualizar stock
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export function AdminProductosPage() {
  const { data, isLoading, isError, error, refetch } = useProductos({ skip: 0, limit: 100 });
  const eliminarMutation = useEliminarProducto();

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [productoStock, setProductoStock] = useState<Producto | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const productos = useMemo(
    () => (Array.isArray(data?.items) ? data.items : []),
    [data]
  );

  const handleEliminar = async (id: number) => {
    setActionError(null);
    try {
      await eliminarMutation.mutateAsync(id);
    } catch (err) {
      setActionError(handleApiError(err, 'No se pudo dar de baja el producto'));
    }
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor('nombre', { header: 'Producto' }),
      columnHelper.display({
        id: 'categoria',
        header: 'Categoría',
        cell: ({ row }) => row.original.categoria?.nombre ?? `#${row.original.categoria_id}`,
      }),
      columnHelper.accessor('precio_base', {
        header: 'Precio',
        cell: (info) => `$${info.getValue().toLocaleString('es-AR')}`,
      }),
      columnHelper.accessor('stock', { header: 'Stock' }),
      columnHelper.accessor('disponible', {
        header: 'Disponible',
        cell: (info) => (info.getValue() ? 'Sí' : 'No'),
      }),
      columnHelper.display({
        id: 'acciones',
        header: 'Acciones',
        cell: ({ row }) => {
          const prod = row.original;
          return (
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                variant="secondary"
                className="px-2 py-1 text-xs"
                onClick={() => setProductoStock(prod)}
              >
                <Boxes className="h-3.5 w-3.5" />
                Stock
              </Button>
              <Button
                variant="ghost"
                className="px-2 py-1 text-xs"
                onClick={() => {
                  setEditando(prod);
                  setFormModalOpen(true);
                }}
              >
                <Pencil className="h-3.5 w-3.5" />
                Editar
              </Button>
              <Button
                variant="ghost"
                className="px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                onClick={() => void handleEliminar(prod.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Baja
              </Button>
            </div>
          );
        },
      }),
    ],
    []
  );

  const table = useReactTable({
    data: productos,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  if (isLoading) return <p className="text-sm text-slate-500">Cargando productos...</p>;
  if (isError)
    return (
      <EstadoError
        mensaje={handleApiError(error, 'Error al cargar productos')}
        onReintentar={() => void refetch()}
      />
    );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Productos</h1>
          <p className="text-sm text-slate-500">ABM de productos, stock y disponibilidad.</p>
        </div>
        <Button
          onClick={() => {
            setEditando(null);
            setFormModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Nuevo producto
        </Button>
      </div>

      {actionError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {actionError}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-slate-100">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.getPageCount() > 1 && (
        <div className="mt-4 flex items-center justify-end gap-2">
          <Button
            variant="secondary"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Anterior
          </Button>
          <span className="text-xs text-slate-600">
            Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}
          </span>
          <Button
            variant="secondary"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Siguiente
          </Button>
        </div>
      )}

      {formModalOpen && (
        <ProductoFormModal
          open={formModalOpen}
          initialData={editando}
          onClose={() => setFormModalOpen(false)}
        />
      )}

      {productoStock && (
        <StockModal producto={productoStock} onClose={() => setProductoStock(null)} />
      )}
    </div>
  );
}