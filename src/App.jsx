import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import AllProducts from './pages/AllProducts'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-logo">Project</div>
        <nav className="navbar-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'navbar-link active' : 'navbar-link'}>Home</NavLink>
          <NavLink to="/allproducts" className={({ isActive }) => isActive ? 'navbar-link active' : 'navbar-link'}>Products</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'navbar-link active' : 'navbar-link'}>Dashboard</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/allproducts" element={<AllProducts />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>React Project &copy; 2025</p>
      </footer>
    </div>
  )
}

export default App
