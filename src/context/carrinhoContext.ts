import { createContext } from 'react'
import type { Acao, EstadoCarrinho } from './carrinhoReducer'

export type ValorCarrinho = {
  estado: EstadoCarrinho
  dispatch: (acao: Acao) => void
  total: number
}

export const CarrinhoContext = createContext<ValorCarrinho | null>(null)
