import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchChannels, fetchPopular } from "../features/videos/videoSlice";
import VideoCard from "../component/VideoCard.jsx";
import Loader from "../component/Loader";
import SuggestedVideoCard from "../component/SuggestedVideoCard";
import { clearRelated, fetchRelatedVideos } from "../features/videos/videoSlice";

export default function Home() {
    const dispatch = useDispatch();
    const { list, loading, nextPageToken } = useSelector((s) => s.videos);
    const { selected, selectedLoading, comments, commentsLoading, related, relatedLoading, relatedNextPageToken } =
        useSelector((s) => s.videos);

    useEffect(() => {
        if (!list.length) dispatch(fetchPopular(""));
    }, [dispatch]);
    useEffect(() => {
        if (!list.length) return;

        const ids = Array.from(
            new Set(list.map(v => v?.snippet?.channelId).filter(Boolean))
        );

        if (ids.length) dispatch(fetchChannels(ids.slice(0, 50))); // API limit ~50
    }, [list, dispatch]);

    return (
        <div>
            {loading && !list.length ? (
                <Loader />
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {list.map((v, i) => (
                            <VideoCard key={i} video={v} />
                        ))}
                    </div>

                    <div className="flex justify-center mt-8">
                        <button
                            disabled={!nextPageToken || loading}
                            onClick={() => dispatch(fetchPopular(nextPageToken))}
                            className="px-5 py-2 rounded-2xl bg-gray-900 text-white dark:bg-white dark:text-black disabled:opacity-50"
                        >
                            {loading ? "Loading..." : "Load More"}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
