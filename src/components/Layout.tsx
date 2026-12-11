import { NavLink, Outlet } from 'react-router'
import { useCarrinho } from '../hooks/useCarrinho'
import { BotaoTema } from './BotaoTema'

const ativo = ({ isActive }: { isActive: boolean }) =>
  `rounded px-1 py-1 focus-visible:outline-2 focus-visible:outline-white ${isActive ? 'font-bold underline' : 'hover:underline'}`

export function Layout() {
  const { estado } = useCarrinho()
  const qtd = estado.itens.reduce((s, i) => s + i.quantidade, 0)

  return (
    <div className="flex min-h-screen flex-col bg-marca-100 font-titulo text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <header className="bg-marca-500 text-white shadow-md dark:bg-marca-700">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 p-4 sm:flex-row sm:justify-between">
          <p className="text-2xl font-bold">Loja do Cabuloso</p>
          <nav className="flex items-center gap-2 text-sm sm:gap-4 sm:text-base">
            <NavLink to="/" end className={ativo}>
              Catálogo
            </NavLink>
            <NavLink to="/carrinho" className={ativo}>
              Carrinho ({qtd})
            </NavLink>
            <NavLink to="/sobre" className={ativo}>
              Sobre
            </NavLink>
            <BotaoTema />
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6">
        <Outlet />
      </main>

      <footer className="bg-marca-700 p-4 text-center text-sm text-white">
        LOJA CRUZEIRAO - TIAW - JULIO CESAR
      </footer>
    </div>
  )
}
