import { useState, useEffect } from 'react'
import Resumen from './components/Resumen'
import MarcaList from './components/MarcaList'
import ProductoList from './components/ProductoList'
import Login from './components/Login'
import './App.css'

function App() {
    const [vista, setVista] = useState('resumen')
    const [theme, setTheme] = useState(() => localStorage.getItem('jtech-theme') || 'dark')
    const [autenticado, setAutenticado] = useState(() => !!localStorage.getItem('token'))

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('jtech-theme', theme)
    }, [theme])


    useEffect(() => {
        const salir = () => setAutenticado(false)
        window.addEventListener('jtech-logout', salir)
        return () => window.removeEventListener('jtech-logout', salir)
    }, [])

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark')
    }

    const cerrarSesion = () => {
        localStorage.removeItem('token')
        setAutenticado(false)
        setVista('resumen')
    }

    return (
        <div>
            <button className="theme-toggle" onClick={toggleTheme}>
                {theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
            </button>
            <h1>J-Tech - Control de Inventario</h1>

            {!autenticado ? (
                <Login onLogin={() => setAutenticado(true)} />
            ) : (
                <>
                    <nav>
                        <button data-testid="nav-resumen" className={vista === 'resumen' ? 'active' : ''} onClick={() => setVista('resumen')}>Resumen</button>
                        <button data-testid="nav-marcas" className={vista === 'marcas' ? 'active' : ''} onClick={() => setVista('marcas')}>Marcas</button>
                        <button data-testid="nav-productos" className={vista === 'productos' ? 'active' : ''} onClick={() => setVista('productos')}>Productos</button>
                        <button data-testid="logout" onClick={cerrarSesion}>Cerrar sesión</button>
                    </nav>
                    {vista === 'resumen' && <Resumen irA={setVista} />}
                    {vista === 'marcas' && <MarcaList />}
                    {vista === 'productos' && <ProductoList />}
                </>
            )}
        </div>
    )
}

export default App