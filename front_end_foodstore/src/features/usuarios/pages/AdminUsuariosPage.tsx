import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { useUsuarios, useActivarUsuario, useDesactivarUsuario } from '../hooks/useUsuarios';
import { useAuthStore } from '../../../store/authStore';
import type { UserPublic } from '../../auth/types/auth.types';
import { Button } from '../../../shared/ui/Button';
import { EstadoError } from '../../../shared/components/EstadoError';
import { handleApiError } from '../../../shared/api/handleApiError';

const columnHelper = createColumnHelper<UserPublic>();

export function AdminUsuariosPage() {
  const currentUser = useAuthStore((s) => s.usuario);
  const { data, isLoading, isError, error, refetch } = useUsuarios();
  const activarMutation = useActivarUsuario();
  const desactivarMutation = useDesactivarUsuario();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const usuarios = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const handleToggle = async (user: UserPublic) => {
    setErrorMsg(null);
    try {
      if (user.disabled) {
        await activarMutation.mutateAsync(user.id);
      } else {
        await desactivarMutation.mutateAsync(user.id);
      }
    } catch (err) {
      setErrorMsg(handleApiError(err, 'No se pudo actualizar el estado del usuario'));
    }
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor('username', { header: 'Usuario' }),
      columnHelper.accessor('full_name', { header: 'Nombre' }),
      columnHelper.accessor('email', { header: 'Email' }),
      columnHelper.accessor('role', { header: 'Rol' }),
      columnHelper.accessor('disabled', {
        header: 'Estado',
        cell: (info) => (info.getValue() ? 'Desactivado' : 'Activo'),
      }),
      columnHelper.display({
        id: 'acciones',
        header: 'Acciones',
        cell: ({ row }) => {
          const u = row.original;
          const esUsuarioActual = currentUser?.id === u.id;

          if (u.disabled) {
            return (
              <Button
                variant="secondary"
                className="px-2.5 py-1 text-xs"
                onClick={() => void handleToggle(u)}
              >
                Activar
              </Button>
            );
          }

          if (esUsuarioActual) {
            return <span className="text-xs text-slate-400">Sesión actual</span>;
          }

          return (
            <Button
              variant="danger"
              className="px-2.5 py-1 text-xs"
              onClick={() => void handleToggle(u)}
            >
              Desactivar
            </Button>
          );
        },
      }),
    ],
    [currentUser?.id]
  );

  const table = useReactTable({
    data: usuarios,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) return <p className="text-sm text-slate-500">Cargando usuarios...</p>;
  if (isError)
    return (
      <EstadoError
        mensaje={handleApiError(error, 'Error al cargar usuarios')}
        onReintentar={() => void refetch()}
      />
    );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Usuarios</h1>
        <p className="text-sm text-slate-500">Activá o desactivá cuentas de usuario.</p>
      </div>

      {errorMsg && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {errorMsg}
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
    </div>
  );
}