import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { activarUsuario, desactivarUsuario, getUsuarios } from '../api/usuarios.api';

export function useUsuarios() {
  return useQuery({
    queryKey: ['usuarios'],
    queryFn: getUsuarios,
  });
}

export function useActivarUsuario() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => activarUsuario(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['usuarios'] }),
  });
}

export function useDesactivarUsuario() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => desactivarUsuario(id),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['usuarios'] }),
  });
}