import { Link } from 'react-router'

export function NaoEncontrada() {
  return (
    <section className="py-10 text-center">
      <p className="text-6xl font-bold text-marca-500 dark:text-marca-300">404</p>
      <h1 className="mt-2 text-2xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block text-marca-500 underline dark:text-marca-300">
        Voltar ao catálogo
      </Link>
    </section>
  )
}
