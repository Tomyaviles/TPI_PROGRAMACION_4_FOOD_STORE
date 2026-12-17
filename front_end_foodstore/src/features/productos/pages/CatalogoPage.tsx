import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useProductos } from '../hooks/useProductos';
import { useCategorias } from '../../categorias/hooks/useCategorias';
import { ProductoCard } from '../components/ProductoCard';
import { SkeletonCard } from '../../../shared/components/Skeleton';
import { EstadoVacio } from '../../../shared/components/EstadoVacio';
import { EstadoError } from '../../../shared/components/EstadoError';
import { Paginacion } from '../../../shared/components/Paginacion';
import { handleApiError } from '../../../shared/api/handleApiError';

const LIMIT = 8;

export function CatalogoPage() {
  const [page, setPage] = useState(0);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [categoriaId, setCategoriaId] = useState<number | undefined>(undefined);

  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(0);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data: categorias } = useCategorias();
  const { data, isLoading, isError, error, refetch } = useProductos({
    skip: page * LIMIT,
    limit: LIMIT,
    search: debouncedSearch || undefined,
    categoria_id: categoriaId,
  });

  const handleCategoriaChange = (id?: number) => {
    setCategoriaId(id);
    setPage(0);
  };

  const categoriasList = Array.isArray(categorias) ? categorias : [];
  const productosList = Array.isArray(data?.items) ? data.items : [];
  const totalProductos = typeof data?.total === 'number' ? data.total : productosList.length;
  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Nuestro Catálogo</h1>
          <p className="text-sm text-slate-500">Elegí tus platos favoritos y armá tu pedido.</p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Buscar productos..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          />
        </div>
      </div>

      {/* Filtro de categorías */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => handleCategoriaChange(undefined)}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            categoriaId === undefined
              ? 'bg-orange-600 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
          }`}
        >
          Todas
        </button>
        {categoriasList.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoriaChange(cat.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              categoriaId === cat.id
                ? 'bg-orange-600 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {cat.nombre}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: LIMIT }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      ) : isError ? (
        <EstadoError
          mensaje={handleApiError(error, 'No se pudo cargar el catálogo')}
          onReintentar={() => void refetch()}
        />
      ) : !data || data.items.length === 0 ? (
        <EstadoVacio
          titulo="No encontramos productos"
          descripcion="Probá cambiando los filtros o el término de búsqueda."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.items.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} />
            ))}
          </div>
          <Paginacion
            page={page}
            limit={LIMIT}
            total={data.total}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}