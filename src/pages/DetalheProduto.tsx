import { Link, useParams } from 'react-router'
import { produtos, real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'

export function DetalheProduto() {
  const { id } = useParams()
  const { estado, dispatch } = useCarrinho()
  const produto = produtos.find((p) => p.id === Number(id))

  if (!produto) {
    return (
      <div className="text-center">
        <p className="text-xl font-bold">Produto não encontrado.</p>
        <Link to="/" className="mt-3 inline-block text-marca-500 underline dark:text-marca-300">
          Voltar ao catálogo
        </Link>
      </div>
    )
  }

  const noCarrinho = estado.itens.find((i) => i.produto.id === produto.id)?.quantidade ?? 0

  return (
    <article className="grid gap-6 rounded-xl bg-white p-6 shadow-md sm:grid-cols-2 dark:bg-slate-800">
      <img src={produto.imagem} alt={`Foto do produto ${produto.nome}`} className="w-full rounded-lg" />
      <div>
        <Link to="/" className="text-sm text-marca-500 underline dark:text-marca-300">
          ← Voltar ao catálogo
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-marca-700 dark:text-marca-300">{produto.nome}</h1>
        <p className="text-slate-500 dark:text-slate-400">{produto.categoria}</p>
        <p className="mt-4">{produto.descricao}</p>
        <p className="mt-4 text-2xl font-bold">{real(produto.preco)}</p>
        <button
          onClick={() => dispatch({ tipo: 'adicionar', produto })}
          className="mt-4 rounded-lg bg-marca-500 px-4 py-2 font-bold text-white transition hover:bg-marca-700 focus-visible:outline-2 focus-visible:outline-marca-500 active:scale-95"
        >
          Adicionar ao carrinho
        </button>
        {noCarrinho > 0 && (
          <p className="mt-3 flex gap-2 text-sm">
            <span>Você tem {noCarrinho} no carrinho.</span>
            <Link to="/carrinho" className="text-marca-500 underline dark:text-marca-300">
              Ver carrinho
            </Link>
          </p>
        )}
      </div>
    </article>
  )
}
