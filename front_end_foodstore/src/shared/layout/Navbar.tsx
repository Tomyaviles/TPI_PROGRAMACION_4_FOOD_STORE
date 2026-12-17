import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, UtensilsCrossed, LogOut, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { Button } from '../ui/Button';

export function Navbar(){
    const {usuario, logout} = useAuthStore()
    const cantidadTotal = useCartStore((state)=> state.cantidadTotal())
    const navigate = useNavigate()
    
    const handleLogout = async() => {
        await logout()
        navigate('/login')
    }


    return (
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-orange-600">
            <UtensilsCrossed className="h-6 w-6" />
            <span>Food Store</span>
          </Link>

          <nav className="hidden items-center gap-4 text-sm font-medium text-slate-600 md:flex">
            <Link to="/" className="hover:text-orange-600">
              Catálogo
            </Link>
            {usuario && (
              <Link to="/mis-pedidos" className="hover:text-orange-600">
                Mis pedidos
              </Link>
            )}
            {usuario?.role === 'admin' && (
              <Link
                to="/admin/resumen"
                className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-slate-800 hover:bg-slate-200"
              >
                <ShieldCheck className="h-4 w-4 text-orange-600" />
                Panel Admin
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/carrito"
            className="relative inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Carrito</span>
            {cantidadTotal > 0 && (
              <span className="rounded-full bg-orange-600 px-1.5 py-0.5 text-xs font-bold text-white">
                {cantidadTotal}
              </span>
            )}
          </Link>

          {usuario ? (
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-xs font-semibold text-slate-800">{usuario.full_name}</p>
                <p className="text-[11px] uppercase tracking-wider text-slate-500">
                  {usuario.role}
                </p>
              </div>
              <Button variant="ghost" onClick={handleLogout} title="Cerrar sesión">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost">Ingresar</Button>
              </Link>
              <Link to="/register">
                <Button variant="primary">Registrarse</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>

    )
}