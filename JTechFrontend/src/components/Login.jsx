import { useState } from 'react'
import axios from 'axios'

const API_LOGIN = 'http://localhost:64075/api/Auth/login'

function Login({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [entrando, setEntrando] = useState(false)

    const entrar = async (e) => {
        e.preventDefault()
        if (entrando) return
        setEntrando(true)
        setError('')
        try {
            const res = await axios.post(API_LOGIN, { username, password })
            localStorage.setItem('token', res.data.token)
            onLogin()
        } catch (err) {
            if (err.response) {
                setError(err.response.data?.message || 'No se pudo iniciar sesión')
            } else {
                setError('No se pudo conectar con el servidor')
            }
        } finally {
            setEntrando(false)
        }
    }

    return (
        <div className="content-card">
            <h2>Iniciar sesión</h2>
            <form onSubmit={entrar}>
                <input
                    data-testid="login-username"
                    placeholder="Usuario"
                    maxLength={50}
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                />
                <input
                    data-testid="login-password"
                    type="password"
                    placeholder="Contraseña"
                    maxLength={50}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                <button data-testid="login-submit" type="submit" disabled={entrando}>
                    {entrando ? 'Entrando...' : 'Entrar'}
                </button>
            </form>
            {error && <p data-testid="login-error" style={{ color: '#FB7185' }}>{error}</p>}
        </div>
    )
}

export default Login