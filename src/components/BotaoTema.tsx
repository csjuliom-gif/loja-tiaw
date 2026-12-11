import { useEffect, useState } from 'react'

export function BotaoTema() {
  const [escuro, setEscuro] = useState(() => localStorage.getItem('tema') === 'escuro')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', escuro)
    localStorage.setItem('tema', escuro ? 'escuro' : 'claro')
  }, [escuro])

  return (
    <button
      onClick={() => setEscuro((e) => !e)}
      aria-label="Alternar tema"
      className="rounded-full bg-white px-3 py-1 text-sm font-bold text-marca-700 focus-visible:outline-2 focus-visible:outline-white dark:bg-slate-700 dark:text-white"
    >
      {escuro ? '☀️ Claro' : '🌙 Escuro'}
    </button>
  )
}
