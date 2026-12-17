import { axiosInstance } from '../../../shared/api/axiosInstance';
import type { EstadoPedido } from '../../../shared/ui/BadgeEstado';
import type { PedidoCreate, PedidoRead, PedidosPaginados } from '../types/pedido.types';

export interface PedidosQueryParams {
  skip?: number;
  limit?: number;
  estado?: EstadoPedido;
}

interface PedidosRawResponse {
  total?: number;
  items?: PedidoRead[];
  pedidos?: PedidoRead[];
  data?: PedidoRead[];
}

export async function crearPedido(payload: PedidoCreate): Promise<PedidoRead> {
  const { data } = await axiosInstance.post<PedidoRead>('/pedidos', payload);
  return data;
}

export async function getPedidos(params: PedidosQueryParams = {}): Promise<PedidosPaginados> {
  const { data } = await axiosInstance.get<PedidosRawResponse | PedidoRead[]>('/pedidos', {
    params,
  });

  if (Array.isArray(data)) {
    return { total: data.length, items: data };
  }

  const rawItems = Array.isArray(data?.items)
    ? data.items
    : Array.isArray(data?.pedidos)
      ? data.pedidos
      : Array.isArray(data?.data)
        ? data.data
        : [];

  return {
    total: typeof data?.total === 'number' ? data.total : rawItems.length,
    items: rawItems,
  };
}

export async function getPedidoById(id: number): Promise<PedidoRead> {
  const { data } = await axiosInstance.get<PedidoRead>(`/pedidos/${id}`);
  return data;
}

export async function cancelarPedido(id: number): Promise<PedidoRead> {
  const { data } = await axiosInstance.patch<PedidoRead>(`/pedidos/${id}/cancelar`);
  return data;
}

// En src/features/pedidos/api/pedidos.api.ts
export async function cambiarEstadoPedido(
  id: number,
  estado: EstadoPedido
): Promise<PedidoRead> {
  const { data } = await axiosInstance.patch<PedidoRead>(`/pedidos/${id}/estado`, { estado });
  return data;
}