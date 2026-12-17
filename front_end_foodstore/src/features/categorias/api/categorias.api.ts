import { axiosInstance } from '../../../shared/api/axiosInstance';
import type { Categoria } from '../types/categoria.types';

export interface CategoriaPayload {
  nombre: string;
  descripcion?: string | null;
}
interface CategoriasPaginadasResponse {
  total?: number;
  items: Categoria[];
}

type CategoriasResponse = Categoria[] | CategoriasPaginadasResponse;

export async function getCategorias(): Promise<Categoria[]> {
  const { data } = await axiosInstance.get<Categoria[] | CategoriasPaginadasResponse>(
    '/categorias',
    { params: { skip: 0, limit: 100 } }
  );
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

export async function crearCategoria(payload: CategoriaPayload): Promise<Categoria> {
  const { data } = await axiosInstance.post<Categoria>('/categorias', payload);
  return data;
}

export async function actualizarCategoria(
  id: number,
  payload: Partial<CategoriaPayload>
): Promise<Categoria> {
  const { data } = await axiosInstance.put<Categoria>(`/categorias/${id}`, payload);
  return data;
}

export async function eliminarCategoria(id: number): Promise<void> {
  await axiosInstance.delete(`/categorias/${id}`);
}