import { RouterProvider } from 'react-router'
import { WifiOff } from 'lucide-react'
import { router } from '@/routes'
import { useNetworkStatus } from '@/hooks/useNetworkStatus'

export function App() {
    const { isOnline } = useNetworkStatus()

    return (
        <>
            {!isOnline && (
                <div
                    role="alert"
                    className="fixed top-0 inset-x-0 z-50 bg-red-600 text-white text-xs font-medium py-2 px-4 flex items-center justify-center gap-2 shadow-lg"
                >
                    <WifiOff className="w-4 h-4 shrink-0" />
                    <span>Você está sem conexão com a internet. Algumas ações podem não funcionar.</span>
                </div>
            )}

            <RouterProvider router={router} />
        </>
    )
}

export default App