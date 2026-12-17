import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from '@tanstack/react-form';
import { useCartStore } from '../../../store/cartStore';
import { useCrearPedido } from '../hooks/usePedidos';
import { handleApiError } from '../../../shared/api/handleApiError';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import type { FormaPago } from '../types/pedido.types';

export function CheckoutForm() {
  const { items, vaciar } = useCartStore();
  const crearPedidoMutation = useCrearPedido();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      direccion_entrega: '',
      forma_pago: 'EFECTIVO' as FormaPago,
      notas: '',
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      if (items.length === 0) {
        setServerError('Tu carrito está vacío.');
        return;
      }

      try {
        await crearPedidoMutation.mutateAsync({
          direccion_entrega: value.direccion_entrega.trim(),
          forma_pago: value.forma_pago,
          notas: value.notas.trim() ? value.notas.trim() : undefined,
          items: items.map((item) => ({
            producto_id: item.producto_id,
            cantidad: item.cantidad,
          })),
        });
        vaciar();
        navigate('/mis-pedidos');
      } catch (error) {
        setServerError(handleApiError(error, 'No se pudo confirmar el pedido'));
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void form.handleSubmit();
      }}
      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      <h2 className="text-lg font-bold text-slate-900">Datos de entrega y pago</h2>

      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form.Field
        name="direccion_entrega"
        validators={{
          onChange: ({ value }) => {
            const trimmed = value.trim();
            if (trimmed.length < 5) return 'Ingresá una dirección de al menos 5 caracteres';
            if (trimmed.length > 200) return 'La dirección no puede superar los 200 caracteres';
            return undefined;
          },
        }}
      >
        {(field) => (
          <Input
            id={field.name}
            label="Dirección de entrega"
            placeholder="Av. San Martín 1234, piso 2"
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            error={field.state.meta.errors[0]}
          />
        )}
      </form.Field>

      <form.Field name="forma_pago">
        {(field) => (
          <div className="flex flex-col gap-1">
            <label htmlFor={field.name} className="text-sm font-medium text-slate-700">
              Forma de pago
            </label>
            <select
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value as FormaPago)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            >
              <option value="EFECTIVO">Efectivo</option>
              <option value="TRANSFERENCIA">Transferencia</option>
            </select>
          </div>
        )}
      </form.Field>

      <form.Field name="notas">
        {(field) => (
          <div className="flex flex-col gap-1">
            <label htmlFor={field.name} className="text-sm font-medium text-slate-700">
              Notas (opcional)
            </label>
            <textarea
              id={field.name}
              rows={3}
              placeholder="Ej. Sin cebolla, tocar timbre..."
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>
        )}
      </form.Field>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button
            type="submit"
            isLoading={isSubmitting || crearPedidoMutation.isPending}
            className="mt-2 w-full"
          >
            Confirmar pedido
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}