import { CheckCircle2 } from 'lucide-react'

export function App() {
    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center justify-center p-6">
            <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                <h1 className="text-3xl font-bold tracking-tight">Ritmo</h1>
            </div>
            <p className="text-zinc-400 text-sm">
                Setup base concluído: Vite + React + TypeScript + Tailwind v4
            </p>
        </main>
    )
}

export default App