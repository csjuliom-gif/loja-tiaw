import { useEffect, useReducer, type ReactNode } from 'react'
import { carrinhoReducer, type EstadoCarrinho } from './carrinhoReducer'
import { CarrinhoContext } from './carrinhoContext'

function carregar(): EstadoCarrinho {
  try {
    return JSON.parse(localStorage.getItem('carrinho') ?? '') as EstadoCarrinho
  } catch {
    return { itens: [] }
  }
}

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [estado, dispatch] = useReducer(carrinhoReducer, undefined, carregar)

  useEffect(() => {
    localStorage.setItem('carrinho', JSON.stringify(estado))
  }, [estado])

  const total = estado.itens.reduce((s, i) => s + i.produto.preco * i.quantidade, 0)

  return <CarrinhoContext value={{ estado, dispatch, total }}>{children}</CarrinhoContext>
}
