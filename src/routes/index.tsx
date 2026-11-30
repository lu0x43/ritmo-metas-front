import { createBrowserRouter, Navigate, Outlet } from 'react-router'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage'
import { WeekDashboardPage } from '@/features/goals/pages/WeekDashboardPage'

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
            {
                path: '/forgot-password',
                element: <ForgotPasswordPage />,
            },
            {
                path: '/reset-password',
                element: <ResetPasswordPage />,
            },
        ],
    },
    {
        element: <PrivateRoute />,
        children: [
            {
                path: '/',
                element: <WeekDashboardPage />,
            },
        ],
    },
    {
        path: '*',
        element: <Navigate to="/" replace />,
    },
])