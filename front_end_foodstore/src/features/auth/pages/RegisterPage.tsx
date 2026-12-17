import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from '@tanstack/react-form';
import { registerUser } from '../api/auth.api';
import { handleApiError } from '../../../shared/api/handleApiError';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';

export function RegisterPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      username: '',
      full_name: '',
      email: '',
      password: '',
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      try {
        await registerUser(value);
        navigate('/login');
      } catch (error) {
        setServerError(handleApiError(error, 'Error al registrar usuario'));
      }
    },
  });

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Crear cuenta</h1>
      <p className="mt-1 text-sm text-slate-500">Registrate para realizar tus pedidos.</p>

      {serverError && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void form.handleSubmit();
        }}
        className="mt-6 flex flex-col gap-4"
      >
        <form.Field
          name="username"
          validators={{
            onChange: ({ value }) =>
              value.trim().length < 3 ? 'Mínimo 3 caracteres' : undefined,
          }}
        >
          {(field) => (
            <Input
              id={field.name}
              label="Nombre de usuario"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              error={field.state.meta.errors[0]}
            />
          )}
        </form.Field>

        <form.Field
          name="full_name"
          validators={{
            onChange: ({ value }) =>
              !value.trim() ? 'El nombre completo es obligatorio' : undefined,
          }}
        >
          {(field) => (
            <Input
              id={field.name}
              label="Nombre completo"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              error={field.state.meta.errors[0]}
            />
          )}
        </form.Field>

        <form.Field
          name="email"
          validators={{
            onChange: ({ value }) =>
              !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Ingresá un email válido' : undefined,
          }}
        >
          {(field) => (
            <Input
              id={field.name}
              type="email"
              label="Correo electrónico"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              error={field.state.meta.errors[0]}
            />
          )}
        </form.Field>

        <form.Field
          name="password"
          validators={{
            onChange: ({ value }) =>
              value.length < 8 ? 'La contraseña debe tener al menos 8 caracteres' : undefined,
          }}
        >
          {(field) => (
            <Input
              id={field.name}
              type="password"
              label="Contraseña"
              placeholder="Mínimo 8 caracteres"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              error={field.state.meta.errors[0]}
            />
          )}
        </form.Field>

        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button type="submit" isLoading={isSubmitting} className="mt-2 w-full">
              Registrarme
            </Button>
          )}
        </form.Subscribe>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        ¿Ya tenés cuenta?{' '}
        <Link to="/login" className="font-semibold text-orange-600 hover:underline">
          Iniciá sesión
        </Link>
      </p>
    </div>
  );
}