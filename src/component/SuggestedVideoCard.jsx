import { Link } from "react-router-dom";

export default function SuggestedVideoCard({ video }) {
    const id = video?.id?.videoId; // search endpoint returns id.videoId
    const sn = video?.snippet;

    if (!id) return null;

    return (
        <Link
            to={`/watch/${id}`}
            className="flex gap-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition"
        >
            <div className="w-40 shrink-0">
                <div className="aspect-video rounded-xl overflow-hidden bg-gray-200 dark:bg-zinc-800">
                    <img
                        src={sn?.thumbnails?.medium?.url}
                        alt={sn?.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </div>
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold line-clamp-2">
                    {sn?.title}
                </p>
                <p className="text-xs text-gray-600 dark:text-zinc-400 mt-1 line-clamp-1">
                    {sn?.channelTitle}
                </p>
            </div>
        </Link>
    );
}
