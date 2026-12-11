import { Link, useNavigate } from 'react-router'
import { real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'

export function Carrinho() {
  const { estado, dispatch, total } = useCarrinho()
  const navigate = useNavigate()
  const qtd = estado.itens.reduce((s, i) => s + i.quantidade, 0)

  function finalizar() {
    dispatch({ tipo: 'limpar' })
    navigate('/pedido-finalizado')
  }

  if (estado.itens.length === 0) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm dark:bg-slate-800">
        <h1 className="text-2xl font-bold text-marca-700 dark:text-marca-300">Seu carrinho está vazio</h1>
        <Link to="/" className="mt-3 inline-block text-marca-500 underline dark:text-marca-300">
          Ver o catálogo
        </Link>
      </div>
    )
  }

  return (
    <section>
      <h1 className="text-3xl font-bold text-marca-700 dark:text-marca-300">Carrinho</h1>

      <ul className="mt-4 space-y-3">
        {estado.itens.map((i) => (
          <li
            key={i.produto.id}
            className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center dark:bg-slate-800"
          >
            <img src={i.produto.imagem} alt={`Foto do produto ${i.produto.nome}`} className="w-20 rounded" />
            <div className="flex-1">
              <Link to={`/produto/${i.produto.id}`} className="font-bold hover:underline">
                {i.produto.nome}
              </Link>
              <p className="text-sm text-slate-500 dark:text-slate-400">{real(i.produto.preco)} cada</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch({ tipo: 'alterarQuantidade', id: i.produto.id, quantidade: i.quantidade - 1 })}
                aria-label={`Diminuir quantidade de ${i.produto.nome}`}
                className="h-8 w-8 rounded bg-marca-100 font-bold text-marca-700 focus-visible:outline-2 focus-visible:outline-marca-500 dark:bg-slate-700 dark:text-white"
              >
                −
              </button>
              <span className="w-6 text-center font-bold">{i.quantidade}</span>
              <button
                onClick={() => dispatch({ tipo: 'alterarQuantidade', id: i.produto.id, quantidade: i.quantidade + 1 })}
                aria-label={`Aumentar quantidade de ${i.produto.nome}`}
                className="h-8 w-8 rounded bg-marca-100 font-bold text-marca-700 focus-visible:outline-2 focus-visible:outline-marca-500 dark:bg-slate-700 dark:text-white"
              >
                +
              </button>
            </div>

            <p className="w-28 font-bold sm:text-right">{real(i.produto.preco * i.quantidade)}</p>

            <button
              onClick={() => dispatch({ tipo: 'remover', id: i.produto.id })}
              aria-label={`Remover ${i.produto.nome}`}
              className="rounded px-2 text-red-600 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-red-600"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-4 rounded-xl bg-white p-4 shadow-md sm:flex-row sm:items-center sm:justify-between dark:bg-slate-800">
        <p className="text-lg">
          {qtd} {qtd === 1 ? 'peça' : 'peças'} · Total: <span className="font-bold">{real(total)}</span>
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => dispatch({ tipo: 'limpar' })}
            className="rounded-lg border border-marca-500 px-4 py-2 font-bold text-marca-500 hover:bg-marca-100 focus-visible:outline-2 focus-visible:outline-marca-500 dark:border-marca-300 dark:text-marca-300 dark:hover:bg-slate-700"
          >
            Esvaziar carrinho
          </button>
          <button
            onClick={finalizar}
            className="rounded-lg bg-marca-500 px-4 py-2 font-bold text-white hover:bg-marca-700 focus-visible:outline-2 focus-visible:outline-marca-500 active:scale-95"
          >
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  )
}
