import { Button } from '../ui/Button';

export function EstadoError({
  mensaje,
  onReintentar,
}: {
  mensaje: string;
  onReintentar?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-8 text-center">
      <p className="text-sm font-medium text-red-800">{mensaje}</p>
      {onReintentar && (
        <Button variant="secondary" onClick={onReintentar} className="mt-4">
          Reintentar
        </Button>
      )}
    </div>
  );
}