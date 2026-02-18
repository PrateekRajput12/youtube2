import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    clearSelected,
    fetchVideoDetails,
    fetchComments,
} from "../features/videos/videoSlice";
import Comment from "../component/Comment";

export default function Watch() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { selected, selectedLoading, comments, commentsLoading } =
        useSelector((s) => s.videos);

    const [showMore, setShowMore] = useState(false);

    useEffect(() => {
        dispatch(fetchVideoDetails(id));
        dispatch(fetchComments(id));

        return () => dispatch(clearSelected());
    }, [id, dispatch]);

    if (selectedLoading || !selected) {
        return <div className="p-6">Loading...</div>;
    }

    const sn = selected.snippet;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* LEFT SIDE */}
            <div className="lg:col-span-2">
                {/* VIDEO PLAYER */}
                <div className="rounded-2xl overflow-hidden border dark:border-zinc-800">
                    <iframe
                        className="w-full aspect-video"
                        src={`https://www.youtube.com/embed/${id}`}
                        allowFullScreen
                    />
                </div>

                {/* TITLE */}
                <h1 className="text-xl font-bold mt-4">{sn.title}</h1>
                <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
                    {sn.channelTitle}
                </p>

                {/* DESCRIPTION BOX */}
                <div className="mt-4 p-4 rounded-2xl bg-gray-100 dark:bg-zinc-900">
                    <p className="text-sm whitespace-pre-line">
                        {showMore
                            ? sn.description
                            : sn.description.slice(0, 150) + "..."}
                    </p>

                    <button
                        onClick={() => setShowMore(!showMore)}
                        className="text-blue-500 text-sm mt-2"
                    >
                        {showMore ? "Show less" : "Read more"}
                    </button>
                </div>

                {/* COMMENTS */}
                <div className="mt-6">
                    <h2 className="text-lg font-semibold mb-3">
                        Comments ({comments.length})
                    </h2>

                    {commentsLoading ? (
                        <p>Loading comments...</p>
                    ) : (
                        comments.map((c) => <Comment key={c.id} c={c} />)
                    )}
                </div>
            </div>

            {/* RIGHT SIDE (placeholder for related videos next step) */}
            <div className="lg:col-span-1">
                <div className="p-4 rounded-2xl bg-gray-100 dark:bg-zinc-900">
                    Related Videos (Next step 🔥)
                </div>
            </div>
        </div>
    );
}
