export function EstadoVacio({
  titulo = 'Sin resultados',
  descripcion = 'No encontramos elementos para mostrar.',
}: {
  titulo?: string;
  descripcion?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <p className="text-base font-semibold text-slate-800">{titulo}</p>
      <p className="mt-1 text-sm text-slate-500">{descripcion}</p>
    </div>
  );
}