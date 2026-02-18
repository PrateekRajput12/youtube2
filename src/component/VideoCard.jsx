import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
    const id = video?.id?.videoId || video?.id;
    const sn = video?.snippet;

    const channelsMap = useSelector((s) => s.videos.channelsMap);
    const channelLogo = channelsMap?.[sn?.channelId];

    return (
        <Link
            to={`/watch/${id}`}
            className="group block rounded-2xl overflow-hidden hover:shadow-lg transition bg-white dark:bg-zinc-950"
        >
            <div className="aspect-video bg-gray-200 dark:bg-zinc-800 overflow-hidden">
                <img
                    src={sn?.thumbnails?.high?.url}
                    alt={sn?.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition"
                    loading="lazy"
                />
            </div>

            <div className="p-3">
                <div className="flex gap-3">
                    {/* ✅ Channel Logo */}
                    <img
                        src={channelLogo || "https://placehold.co/36x36?text=+"}
                        alt={sn?.channelTitle || "channel"}
                        className="w-9 h-9 rounded-full object-cover bg-gray-200 dark:bg-zinc-800 shrink-0"
                        loading="lazy"
                        onError={(e) => {
                            e.currentTarget.src = "https://placehold.co/36x36?text=+";
                        }}
                    />

                    <div className="min-w-0">
                        <h3 className="font-semibold text-sm line-clamp-2">{sn?.title}</h3>
                        <p className="text-xs text-gray-600 dark:text-zinc-400 mt-1">
                            {sn?.channelTitle}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    );
}
