import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from '@tanstack/react-form';
import { useAuthStore } from '../../../store/authStore';
import { handleApiError } from '../../../shared/api/handleApiError';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';

export function LoginPage() {

    const login = useAuthStore((state) => state.login)
    const navigate = useNavigate()
    const [serverError, setServerError] = useState<string | null>(null)

    const form = useForm({
        defaultValues: {
            username: '',
            password: ''
        },
        onSubmit: async({value}) => {
            setServerError(null)
            try{
                await login(value)
                const currentUser = useAuthStore.getState().usuario
                navigate(currentUser?.role === 'admin' ? '/admin/resumen' : '/')
            }catch(error){
                setServerError(handleApiError(error, 'Error al iniciar sesion'))
            }
        }


    })


    return (
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Iniciar sesión</h1>
      <p className="mt-1 text-sm text-slate-500">Ingresá con tu usuario y contraseña.</p>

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
            onChange: ({ value }) => (!value.trim() ? 'El usuario es obligatorio' : undefined),
          }}
        >
          {(field) => (
            <Input
              id={field.name}
              label="Usuario"
              placeholder="ej. admin"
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
            onChange: ({ value }) => (!value ? 'La contraseña es obligatoria' : undefined),
          }}
        >
          {(field) => (
            <Input
              id={field.name}
              type="password"
              label="Contraseña"
              placeholder="••••••••"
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
              Ingresar
            </Button>
          )}
        </form.Subscribe>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        ¿No tenés cuenta?{' '}
        <Link to="/register" className="font-semibold text-orange-600 hover:underline">
          Registrate acá
        </Link>
      </p>
    </div>

    )
    
}
