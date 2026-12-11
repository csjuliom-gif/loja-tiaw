import { Link } from 'react-router'
import type { Produto } from '../types/produto'
import { real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'

type CardProdutoProps = {
  produto: Produto
}

export function CardProduto({ produto }: CardProdutoProps) {
  const { dispatch } = useCarrinho()

  return (
    <li className="flex flex-col rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-800">
      <Link to={`/produto/${produto.id}`} className="rounded focus-visible:outline-2 focus-visible:outline-marca-500">
        <img src={produto.imagem} alt={`Foto do produto ${produto.nome}`} className="w-full rounded-lg" />
        <h2 className="mt-3 font-bold text-marca-700 dark:text-marca-300">{produto.nome}</h2>
      </Link>
      <p className="text-sm text-slate-500 dark:text-slate-400">{produto.categoria}</p>
      <p className="mb-3 mt-1 text-lg font-bold">{real(produto.preco)}</p>
      <button
        onClick={() => dispatch({ tipo: 'adicionar', produto })}
        aria-label={`Adicionar ${produto.nome} ao carrinho`}
        className="rounded-lg bg-marca-500 px-3 py-2 font-bold text-white transition hover:bg-marca-700 focus-visible:outline-2 focus-visible:outline-marca-500 active:scale-95"
      >
        Adicionar
      </button>
    </li>
  )
}
