
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  actualizarCategoria,
  crearCategoria,
  eliminarCategoria,
  getCategorias,
  type CategoriaPayload,
} from '../api/categorias.api';

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: getCategorias,
  });
}

export function useCrearCategoria() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CategoriaPayload) => crearCategoria(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['categorias'] }),
  });
}

export function useActualizarCategoria() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<CategoriaPayload> }) =>
      actualizarCategoria(id, payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['categorias'] });
      void qc.invalidateQueries({ queryKey: ['productos'] });
    },
  });
}

export function useEliminarCategoria() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => eliminarCategoria(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['categorias'] });
      void qc.invalidateQueries({ queryKey: ['productos'] });
    },
  });
}