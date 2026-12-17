import { axiosInstance } from '../../../shared/api/axiosInstance';
import type { Producto, ProductosPaginados } from '../types/producto.types';

export interface ProductosQueryParams {
  skip?: number;
  limit?: number;
  search?: string;
  categoria_id?: number;
  disponible?: boolean;
}

interface ProductosRawResponse {
  total?: number;
  items?: Producto[];
  productos?: Producto[];
  data?: Producto[];
}

export async function getProductos(params: ProductosQueryParams): Promise<ProductosPaginados> {
  const { data } = await axiosInstance.get<ProductosRawResponse | Producto[]>('/productos', {
    params,
  });

  if (Array.isArray(data)) {
    return { total: data.length, items: data };
  }

  const rawItems = Array.isArray(data?.items)
    ? data.items
    : Array.isArray(data?.productos)
      ? data.productos
      : Array.isArray(data?.data)
        ? data.data
        : [];

  return {
    total: typeof data?.total === 'number' ? data.total : rawItems.length,
    items: rawItems,
  };
}

export interface ProductoPayload {
  categoria_id: number;
  nombre: string;
  descripcion?: string | null;
  precio_base: number;
  imagen_url?: string | null;
  stock: number;
  disponible: boolean;
}

export interface ProductoStockPayload {
  stock: number;
  disponible: boolean;
}

export async function crearProducto(payload: ProductoPayload): Promise<Producto> {
  const { data } = await axiosInstance.post<Producto>('/productos', payload);
  return data;
}

export async function actualizarProducto(
  id: number,
  payload: Partial<ProductoPayload>
): Promise<Producto> {
  const { data } = await axiosInstance.put<Producto>(`/productos/${id}`, payload);
  return data;
}

export async function actualizarStockProducto(
  id: number,
  payload: ProductoStockPayload
): Promise<Producto> {
  const { data } = await axiosInstance.patch<Producto>(`/productos/${id}/stock`, payload);
  return data;
}

export async function eliminarProducto(id: number): Promise<void> {
  await axiosInstance.delete(`/productos/${id}`);
}

