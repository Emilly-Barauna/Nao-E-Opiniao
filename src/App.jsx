import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import PaginaTema from './pages/PaginaTema'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tema/:nomeTema" element={<PaginaTema />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App