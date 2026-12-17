import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '../../../shared/ui/Button';

export function UnauthorizedPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <ShieldAlert className="h-12 w-12 text-red-500" />
      <h1 className="mt-4 text-xl font-bold text-slate-900">Acceso denegado</h1>
      <p className="mt-2 text-sm text-slate-600">
        No tenés permisos suficientes para ver esta sección.
      </p>
      <Link to="/" className="mt-6">
        <Button>Volver al catálogo</Button>
      </Link>
    </div>
  );
}