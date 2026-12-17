import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { useForm } from '@tanstack/react-form';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import {
  useCategorias,
  useCrearCategoria,
  useActualizarCategoria,
  useEliminarCategoria,
} from '../hooks/useCategorias';
import type { Categoria } from '../types/categoria.types';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { Modal } from '../../../shared/ui/Modal';
import { EstadoError } from '../../../shared/components/EstadoError';
import { handleApiError } from '../../../shared/api/handleApiError';

const columnHelper = createColumnHelper<Categoria>();

function CategoriaFormModal({
  open,
  initialData,
  onClose,
}: {
  open: boolean;
  initialData: Categoria | null;
  onClose: () => void;
}) {
  const crearMutation = useCrearCategoria();
  const actualizarMutation = useActualizarCategoria();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      nombre: initialData?.nombre ?? '',
      descripcion: initialData?.descripcion ?? '',
    },
    onSubmit: async ({ value }) => {
      setFormError(null);
      try {
        const payload = {
          nombre: value.nombre.trim(),
          descripcion: value.descripcion.trim() ? value.descripcion.trim() : null,
        };
        if (initialData) {
          await actualizarMutation.mutateAsync({ id: initialData.id, payload });
        } else {
          await crearMutation.mutateAsync(payload);
        }
        onClose();
      } catch (error) {
        setFormError(handleApiError(error, 'Error al guardar categoría'));
      }
    },
  });

  return (
    <Modal
      open={open}
      title={initialData ? 'Editar categoría' : 'Nueva categoría'}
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
        className="flex flex-col gap-4"
      >
        <form.Field
          name="nombre"
          validators={{
            onChange: ({ value }) => {
              const len = value.trim().length;
              if (len < 2) return 'Mínimo 2 caracteres';
              if (len > 100) return 'Máximo 100 caracteres';
              return undefined;
            },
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

export function AdminCategoriasPage() {
  const { data, isLoading, isError, error, refetch } = useCategorias();
  const eliminarMutation = useEliminarCategoria();
  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState<Categoria | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const categorias = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const handleEliminar = async (id: number) => {
    setActionError(null);
    try {
      await eliminarMutation.mutateAsync(id);
    } catch (err) {
      setActionError(handleApiError(err, 'No se pudo dar de baja la categoría'));
    }
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor('id', { header: 'ID' }),
      columnHelper.accessor('nombre', { header: 'Nombre' }),
      columnHelper.accessor('descripcion', {
        header: 'Descripción',
        cell: (info) => info.getValue() ?? '—',
      }),
      columnHelper.display({
        id: 'acciones',
        header: 'Acciones',
        cell: ({ row }) => {
          const cat = row.original;
          return (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="px-2 py-1 text-xs"
                onClick={() => {
                  setEditando(cat);
                  setModalOpen(true);
                }}
              >
                <Pencil className="h-3.5 w-3.5" />
                Editar
              </Button>
              <Button
                variant="ghost"
                className="px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                onClick={() => void handleEliminar(cat.id)}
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
    data: categorias,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  if (isLoading) return <p className="text-sm text-slate-500">Cargando categorías...</p>;
  if (isError)
    return (
      <EstadoError
        mensaje={handleApiError(error, 'Error al cargar categorías')}
        onReintentar={() => void refetch()}
      />
    );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Categorías</h1>
          <p className="text-sm text-slate-500">ABM de categorías del catálogo.</p>
        </div>
        <Button
          onClick={() => {
            setEditando(null);
            setModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Nueva categoría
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

      {modalOpen && (
        <CategoriaFormModal
          open={modalOpen}
          initialData={editando}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}