import { Link } from 'react-router'

export function PedidoFinalizado() {
  return (
    <section className="rounded-xl bg-white p-8 text-center shadow-sm dark:bg-slate-800">
      <h1 className="text-3xl font-bold text-marca-700 dark:text-marca-300">Pedido finalizado!</h1>
      <p className="mt-3">Obrigado pela compra. Seu carrinho foi esvaziado.</p>
      <Link to="/" className="mt-4 inline-block text-marca-500 underline dark:text-marca-300">
        Voltar ao catálogo
      </Link>
    </section>
  )
}
