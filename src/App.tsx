import { BrowserRouter, Routes, Route } from 'react-router'
import { Layout } from './components/Layout'
import { Catalogo } from './pages/Catalogo'
import { DetalheProduto } from './pages/DetalheProduto'
import { Carrinho } from './pages/Carrinho'
import { Sobre } from './pages/Sobre'
import { PedidoFinalizado } from './pages/PedidoFinalizado'
import { NaoEncontrada } from './pages/NaoEncontrada'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Catalogo />} />
          <Route path="/produto/:id" element={<DetalheProduto />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/pedido-finalizado" element={<PedidoFinalizado />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
