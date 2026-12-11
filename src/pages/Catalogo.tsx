import { useState } from 'react'
import type { Categoria } from '../types/produto'
import { categorias, produtos } from '../data/produtos'
import { CardProduto } from '../components/CardProduto'

export function Catalogo() {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState<Categoria | 'todas'>('todas')

  const filtrados = produtos.filter(
    (p) =>
      p.nome.toLowerCase().includes(busca.toLowerCase()) && (categoria === 'todas' || p.categoria === categoria),
  )

  return (
    <section>
      <h1 className="text-3xl font-bold text-marca-700 dark:text-marca-300">Catálogo</h1>

      <div className="mt-4 flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm sm:flex-row dark:bg-slate-800">
        <div className="flex-1">
          <label htmlFor="busca" className="text-sm font-semibold">
            Buscar
          </label>
          <input
            id="busca"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex.: retrô"
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 focus-visible:outline-2 focus-visible:outline-marca-500 dark:border-slate-600 dark:bg-slate-700"
          />
        </div>
        <div className="sm:w-56">
          <label htmlFor="categoria" className="text-sm font-semibold">
            Categoria
          </label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value as Categoria | 'todas')}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 focus-visible:outline-2 focus-visible:outline-marca-500 dark:border-slate-600 dark:bg-slate-700"
          >
            <option value="todas">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtrados.length === 0 && <p className="mt-6 text-center">Nenhum produto encontrado.</p>}

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {filtrados.map((p) => (
          <CardProduto key={p.id} produto={p} />
        ))}
      </ul>
    </section>
  )
}
