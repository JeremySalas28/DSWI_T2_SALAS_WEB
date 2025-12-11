import { Routes, Route, Link } from 'react-router-dom'
import BooksPage from './pages/BooksPage'
import LoansPage from './pages/LoansPage'
// informational pages removed to keep UI minimal for exam

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-brand">📚 Biblioteca</div>
        <div className="navbar-menu">
          <Link to="/" className="navbar-item">Libros</Link>
          <Link to="/loans" className="navbar-item">Préstamos</Link>
          {/* Dados de baja and Liquidación views removed */}
        </div>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/" element={<BooksPage />} />
          <Route path="/loans" element={<LoansPage />} />
          {/* removed routes for bajas/liquidaciones */}
        </Routes>
      </main>
    </div>
  )
}
