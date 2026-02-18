export default function Loader() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-800">
                    <div className="aspect-video bg-gray-200 dark:bg-zinc-800 animate-pulse" />
                    <div className="p-3 space-y-2">
                        <div className="h-3 w-4/5 bg-gray-200 dark:bg-zinc-800 animate-pulse rounded" />
                        <div className="h-3 w-3/5 bg-gray-200 dark:bg-zinc-800 animate-pulse rounded" />
                    </div>
                </div>
            ))}
        </div>
    );
}
