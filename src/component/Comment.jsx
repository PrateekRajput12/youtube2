export default function Comment({ c }) {
    const sn = c.snippet.topLevelComment.snippet;
    const replies = c.replies?.comments || [];

    return (
        <div className="flex gap-3 mt-4">
            <img
                src={sn.authorProfileImageUrl}
                alt=""
                className="w-10 h-10 rounded-full"
            />

            <div className="flex-1">
                <p className="text-sm font-semibold">{sn.authorDisplayName}</p>
                <p className="text-sm text-gray-700 dark:text-zinc-300 mt-1">
                    {sn.textDisplay}
                </p>

                {/* Replies */}
                {replies.length > 0 && (
                    <div className="ml-6 mt-3 border-l border-gray-300 dark:border-zinc-700 pl-3">
                        {replies.map((r) => {
                            const rs = r.snippet;
                            return (
                                <div key={r.id} className="flex gap-2 mt-3">
                                    <img
                                        src={rs.authorProfileImageUrl}
                                        className="w-8 h-8 rounded-full"
                                    />
                                    <div>
                                        <p className="text-xs font-semibold">
                                            {rs.authorDisplayName}
                                        </p>
                                        <p className="text-xs text-gray-600 dark:text-zinc-400">
                                            {rs.textDisplay}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
