
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { getProductos, type ProductosQueryParams } from '../api/productos.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  actualizarProducto,
  actualizarStockProducto,
  crearProducto,
  eliminarProducto,
  type ProductoPayload,
  type ProductoStockPayload,
} from '../api/productos.api';

export function useCrearProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: ProductoPayload) => crearProducto(payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['productos'] }),
  });
}

export function useActualizarProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<ProductoPayload> }) =>
      actualizarProducto(id, payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['productos'] }),
  });
}

export function useActualizarStockProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: ProductoStockPayload }) =>
      actualizarStockProducto(id, payload),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['productos'] }),
  });
}

export function useEliminarProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => eliminarProducto(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['productos'] }),
  });
}
export function useProductos(params: ProductosQueryParams) {
  return useQuery({
    queryKey: ['productos', params],
    queryFn: () => getProductos(params),
    placeholderData: keepPreviousData,
  });
}