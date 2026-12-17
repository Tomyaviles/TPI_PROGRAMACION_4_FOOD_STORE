import { useMutation, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import {
  cancelarPedido,
  cambiarEstadoPedido,
  crearPedido,
  getPedidoById,
  getPedidos,
  type PedidosQueryParams,
} from '../api/pedidos.api';
import { getResumenPedidos } from '../api/resumen.api';
import type { PedidoCreate } from '../types/pedido.types';
import type { EstadoPedido } from '../../../shared/ui/BadgeEstado';

export function usePedidos(params: PedidosQueryParams = {}) {
  return useQuery({
    queryKey: ['pedidos', params],
    queryFn: () => getPedidos(params),
    placeholderData: keepPreviousData,
  });
}

export function usePedidoDetalle(id: number | null) {
  return useQuery({
    queryKey: ['pedido', id],
    queryFn: () => getPedidoById(id as number),
    enabled: id !== null,
  });
}

export function useResumenPedidos() {
  return useQuery({
    queryKey: ['resumen-pedidos'],
    queryFn: getResumenPedidos,
  });
}

export function useCrearPedido() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: PedidoCreate) => crearPedido(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['pedidos'] });
      void queryClient.invalidateQueries({ queryKey: ['productos'] });
      void queryClient.invalidateQueries({ queryKey: ['resumen-pedidos'] });
    },
  });
}

export function useCambiarEstadoPedido() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, estado }: { id: number; estado: EstadoPedido }) =>
      cambiarEstadoPedido(id, estado),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['pedidos'] });
      void qc.invalidateQueries({ queryKey: ['productos'] });
      void qc.invalidateQueries({ queryKey: ['resumen-pedidos'] });
    },
  });
}

export function useCancelarPedido() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => cancelarPedido(id),
    onSuccess: (pedidoActualizado) => {
      void queryClient.invalidateQueries({ queryKey: ['pedidos'] });
      void queryClient.invalidateQueries({ queryKey: ['pedido', pedidoActualizado.id] });
      void queryClient.invalidateQueries({ queryKey: ['productos'] });
      void queryClient.invalidateQueries({ queryKey: ['resumen-pedidos'] });
    },
  });
}