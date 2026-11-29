export function WeekDashboardSkeleton() {
    return (
        <div className="w-full max-w-5xl mx-auto px-5 pt-2 pb-24 lg:pb-12 animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 lg:gap-12">
                <div className="space-y-6">
                    <div className="space-y-2.5">
                        <div className="h-2 w-full bg-[#18181B] rounded-full" />
                        <div className="h-3.5 w-44 bg-[#18181B] rounded" />
                    </div>

                    <div className="border-t border-zinc-800/60 pt-5 flex flex-wrap gap-2.5">
                        <div className="h-9 w-24 bg-[#141414] rounded-full" />
                        <div className="h-9 w-36 bg-[#141414] rounded-full" />
                        <div className="h-9 w-48 bg-[#141414] rounded-full" />
                        <div className="h-9 w-32 bg-[#141414] rounded-full" />
                        <div className="h-9 w-40 bg-[#141414] rounded-full" />
                        <div className="h-9 w-24 bg-[#141414] rounded-full" />
                    </div>
                </div>

                <div className="space-y-4 lg:border-l lg:border-zinc-800/60 lg:pl-12">
                    <div className="h-6 w-32 bg-[#18181B] rounded mb-5" />
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="h-5 w-full bg-[#141414] rounded" />
                    ))}
                </div>
            </div>
        </div>
    )
}