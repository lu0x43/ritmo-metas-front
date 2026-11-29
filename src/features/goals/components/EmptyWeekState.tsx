import { Plus } from 'lucide-react'

interface EmptyWeekStateProps {
    onOpenCreateModal: () => void
}

export function EmptyWeekState({ onOpenCreateModal }: EmptyWeekStateProps) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-5 py-12">
            <div className="relative w-36 h-36 flex items-center justify-center mb-6">
                <svg viewBox="0 0 144 144" className="w-full h-full" fill="none" aria-hidden="true">
                    <circle
                        cx="72"
                        cy="72"
                        r="56"
                        stroke="#27272A"
                        strokeWidth="1.5"
                        strokeDasharray="2 5"
                    />
                    <circle cx="72" cy="72" r="32" stroke="#27272A" strokeWidth="1.2" />

                    <circle cx="72" cy="16" r="5" fill="#A3E635" />
                    <circle cx="116" cy="37" r="3.5" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="1.2" />
                    <circle cx="127" cy="85" r="3.5" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="1.2" />
                    <circle cx="96" cy="123" r="3.5" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="1.2" />
                    <circle cx="48" cy="123" r="3.5" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="1.2" />
                    <circle cx="17" cy="85" r="3.5" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="1.2" />
                    <circle cx="28" cy="37" r="3.5" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="1.2" />

                    <path
                        d="M72 62.5C66.7533 62.5 62.5 66.7533 62.5 72C62.5 77.2467 66.7533 81.5 72 81.5C77.2467 81.5 81.5 77.2467 81.5 72"
                        stroke="#A3E635"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                    />
                    <circle cx="78.8" cy="65.2" r="2.2" fill="#A3E635" />
                </svg>
            </div>

            <h1 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                Sua semana começa aqui
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-[290px] mt-2 leading-relaxed">
                Cadastre uma atividade que te faz bem e quantas vezes por semana você quer fazer.
            </p>

            <button
                type="button"
                onClick={onOpenCreateModal}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#A3E635] hover:bg-[#bef264] text-zinc-950 font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
            >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Cadastrar primeira meta</span>
            </button>
        </div>
    )
}