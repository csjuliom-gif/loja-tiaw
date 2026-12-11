import type { Categoria, Produto } from '../types/produto'

export const categorias: Categoria[] = ['Camisa', 'Retrô', 'Treino', 'Acessório']

export const produtos: Produto[] = [
  {
    id: 1,
    nome: 'Camisa Azul 2026',
    preco: 249.9,
    categoria: 'Camisa',
    descricao: 'Camisa principal da temporada, azul com detalhes brancos. Tecido leve que seca rápido.',
    imagem: '/produtos/1.svg',
  },
  {
    id: 2,
    nome: 'Camisa Branca 2026',
    preco: 229.9,
    categoria: 'Camisa',
    descricao: 'Camisa reserva, branca com gola azul. Boa para jogos fora de casa.',
    imagem: '/produtos/2.svg',
  },
  {
    id: 3,
    nome: 'Camisa de Goleiro',
    preco: 219.9,
    categoria: 'Camisa',
    descricao: 'Camisa amarela de goleiro com mangas reforçadas.',
    imagem: '/produtos/3.svg',
  },
  {
    id: 4,
    nome: 'Retrô 1966',
    preco: 179.9,
    categoria: 'Retrô',
    descricao: 'Réplica da camisa dos anos 60, em azul escuro e gola branca.',
    imagem: '/produtos/4.svg',
  },
  {
    id: 5,
    nome: 'Retrô 1976',
    preco: 179.9,
    categoria: 'Retrô',
    descricao: 'Réplica da camisa dos anos 70, azul royal com faixa branca.',
    imagem: '/produtos/5.svg',
  },
  {
    id: 6,
    nome: 'Retrô 2003',
    preco: 189.9,
    categoria: 'Retrô',
    descricao: 'Réplica da camisa de 2003, azul com detalhes amarelos.',
    imagem: '/produtos/6.svg',
  },
  {
    id: 7,
    nome: 'Camisa de Treino',
    preco: 149.9,
    categoria: 'Treino',
    descricao: 'Camisa cinza usada nos treinos, com tecido que deixa o corpo respirar.',
    imagem: '/produtos/7.svg',
  },
  {
    id: 8,
    nome: 'Agasalho de Viagem',
    preco: 299.9,
    categoria: 'Treino',
    descricao: 'Agasalho azul escuro para os dias frios e para as viagens do time.',
    imagem: '/produtos/8.svg',
  },
  {
    id: 9,
    nome: 'Boné Azul',
    preco: 79.9,
    categoria: 'Acessório',
    descricao: 'Boné azul com aba curva e ajuste atrás.',
    imagem: '/produtos/9.svg',
  },
  {
    id: 10,
    nome: 'Cachecol Azul e Branco',
    preco: 69.9,
    categoria: 'Acessório',
    descricao: 'Cachecol listrado azul e branco para levar ao estádio.',
    imagem: '/produtos/10.svg',
  },
]

const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function real(valor: number) {
  return formatador.format(valor)
}
