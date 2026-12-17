import { Button } from '../ui/Button';

interface PaginacionProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (newPage: number) => void;
}

export function Paginacion({ page, limit, total, onPageChange }: PaginacionProps) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
      <span className="text-sm text-slate-600">
        Página <strong>{page + 1}</strong> de <strong>{totalPages}</strong> ({total} resultados)
      </span>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          disabled={page === 0}
          onClick={() => onPageChange(page - 1)}
        >
          Anterior
        </Button>
        <Button
          variant="secondary"
          disabled={page + 1 >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
}