import { axiosInstance } from '../../../shared/api/axiosInstance';
import type { UserPublic } from '../../auth/types/auth.types';

export async function getUsuarios(): Promise<UserPublic[]> {
  const { data } = await axiosInstance.get<UserPublic[] | { items: UserPublic[] }>(
    '/admin/usuarios'
  );
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

export async function activarUsuario(id: number): Promise<UserPublic> {
  const { data } = await axiosInstance.post<UserPublic>(`/admin/usuarios/${id}/activar`);
  return data;
}

export async function desactivarUsuario(id: number): Promise<UserPublic> {
  const { data } = await axiosInstance.post<UserPublic>(`/admin/usuarios/${id}/desactivar`);
  return data;
}