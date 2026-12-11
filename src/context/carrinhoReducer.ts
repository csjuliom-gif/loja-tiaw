import type { Produto } from '../types/produto'

export type Item = { produto: Produto; quantidade: number }
export type EstadoCarrinho = { itens: Item[] }

export type Acao =
  | { tipo: 'adicionar'; produto: Produto }
  | { tipo: 'remover'; id: number }
  | { tipo: 'alterarQuantidade'; id: number; quantidade: number }
  | { tipo: 'limpar' }

export function carrinhoReducer(estado: EstadoCarrinho, acao: Acao): EstadoCarrinho {
  switch (acao.tipo) {
    case 'adicionar': {
      const existe = estado.itens.find((i) => i.produto.id === acao.produto.id)
      return existe
        ? {
            itens: estado.itens.map((i) =>
              i.produto.id === acao.produto.id ? { ...i, quantidade: i.quantidade + 1 } : i,
            ),
          }
        : { itens: [...estado.itens, { produto: acao.produto, quantidade: 1 }] }
    }
    case 'remover':
      return { itens: estado.itens.filter((i) => i.produto.id !== acao.id) }
    case 'alterarQuantidade':
      return {
        itens: estado.itens.map((i) =>
          i.produto.id === acao.id ? { ...i, quantidade: Math.max(1, acao.quantidade) } : i,
        ),
      }
    case 'limpar':
      return { itens: [] }
  }
}
