import { AlertCircle } from 'lucide-react'

interface WeekErrorStateProps {
    onRetry: () => void
}

export function WeekErrorState({ onRetry }: WeekErrorStateProps) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-5 pb-24 lg:pb-12">
            <div className="w-12 h-12 rounded-full bg-[#2A1215] flex items-center justify-center mb-4">
                <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Não deu pra carregar sua semana
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-[300px] mt-1.5 leading-relaxed">
                Pode ser a conexão ou um problema nosso. Suas metas estão salvas.
            </p>
            <button
                type="button"
                onClick={onRetry}
                className="mt-5 bg-[#18181B] hover:bg-zinc-800 text-zinc-200 text-xs sm:text-sm font-medium py-2.5 px-5 rounded-lg transition-colors cursor-pointer"
            >
                Tentar de novo
            </button>
        </div>
    )
}