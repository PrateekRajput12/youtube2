import { Link } from "react-router-dom";
import { shorten, formatViews } from "../utils/format.js";

export default function SuggestedVideoCard({ item }) {
    const videoId = item.id?.videoId || item.id;
    const s = item.snippet;

    return (
        <Link to={`/watch/${videoId}`} className="flex gap-3 group">
            <div className="w-40 aspect-video rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
                <img
                    src={s?.thumbnails?.medium?.url}
                    alt={s?.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                    loading="lazy"
                />
            </div>

            <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug line-clamp-2">
                    {shorten(s?.title, 60)}
                </p>
                <p className="text-xs text-gray-600 mt-1 truncate">{s?.channelTitle}</p>

                {item.statistics?.viewCount && (
                    <p className="text-xs text-gray-600 mt-1">
                        {formatViews(item.statistics.viewCount)} views
                    </p>
                )}
            </div>
        </Link>
    );
}
