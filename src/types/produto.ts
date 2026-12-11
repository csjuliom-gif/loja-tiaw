export type Categoria = 'Camisa' | 'Retrô' | 'Treino' | 'Acessório'

export type Produto = {
  id: number
  nome: string
  preco: number
  categoria: Categoria
  descricao: string
  imagem: string
}
