import { createBrowserRouter, Navigate, Outlet } from 'react-router'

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
                element: (
                    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex items-center justify-center">
                        <p>Tela de Login (Em construção na Task #03)</p>
                    </div>
                ),
            },
            {
                path: '/cadastro',
                element: (
                    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex items-center justify-center">
                        <p>Tela de Cadastro (Em construção na Task #03)</p>
                    </div>
                ),
            },
        ],
    },
    {
        element: <PrivateRoute />,
        children: [
            {
                path: '/',
                element: (
                    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex items-center justify-center">
                        <p>Dashboard Semanal (Em construção na Task #04)</p>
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