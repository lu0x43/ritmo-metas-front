import { createBrowserRouter, Navigate, Outlet } from 'react-router'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'

function PrivateRoute() {
    const isAuthenticated = Boolean(localStorage.getItem('@ritmo:token'))

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

function PublicRoute() {
    const isAuthenticated = Boolean(localStorage.getItem('@ritmo:token'))

    if (isAuthenticated) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export const router = createBrowserRouter([
    {
        element: <PublicRoute />,
        children: [
            {
                path: '/login',
                element: <LoginPage />,
            },
            {
                path: '/cadastro',
                element: <RegisterPage />,
            },
        ],
    },
    {
        element: <PrivateRoute />,
        children: [
            {
                path: '/',
                element: (
                    <div className="min-h-screen bg-[#0A0A0A] text-zinc-50 flex flex-col items-center justify-center gap-4">
                        <p className="text-sm text-zinc-300">Dashboard Semanal (Em construção na Task #04)</p>
                        <button
                            type="button"
                            onClick={() => {
                                localStorage.removeItem('@ritmo:token')
                                localStorage.removeItem('@ritmo:user')
                                window.location.href = '/login'
                            }}
                            className="text-xs text-[#A3E635] hover:underline cursor-pointer"
                        >
                            Sair (Limpar sessão de teste)
                        </button>
                    </div>
                ),
            },
        ],
    },
    {
        path: '*',
        element: <Navigate to="/" replace />,
    },
])