import axios from "axios";

const BASE = "https://www.googleapis.com/youtube/v3";
const key = "AIzaSyCeHswSuLqnsiJG8NI-_nEDXjyf_2LV_y8";

export const fetchPopularAPI = async (pageToken = "") => {
    const { data } = await axios.get(`${BASE}/videos`, {
        params: {
            part: "snippet,contentDetails,statistics",
            chart: "mostPopular",
            regionCode: "IN",
            maxResults: 24,
            pageToken,
            key,
        },
    });
    return data;
};

export const searchVideosAPI = async (q, pageToken = "") => {
    const { data } = await axios.get(`${BASE}/search`, {
        params: {
            part: "snippet",
            q,
            type: "video",
            maxResults: 24,
            pageToken,
            key,
        },
    });
    return data;
};

export const fetchVideoDetailsAPI = async (id) => {
    const { data } = await axios.get(`${BASE}/videos`, {
        params: { part: "snippet,statistics,contentDetails", id, key },
    });
    return data;
};

export const fetchCommentsAPI = async (videoId) => {
    const { data } = await axios.get(`${BASE}/commentThreads`, {
        params: { part: "snippet", videoId, maxResults: 20, key },
    });
    return data;
};

// ✅ NEW: related videos (search endpoint)
export const fetchRelatedVideosAPI = async (videoId, pageToken = "") => {
    const params = {
        part: "snippet",
        relatedToVideoId: videoId,
        type: "video",
        maxResults: 20,
        key,
    };
    if (pageToken) params.pageToken = pageToken;

    const { data } = await axios.get(`${BASE}/search`, { params });
    return data;
};

// ✅ NEW: batch fetch stats for a list of videoIds (to show views)
export const fetchVideosByIdsAPI = async (ids = []) => {
    if (!ids.length) return { items: [] };
    const { data } = await axios.get(`${BASE}/videos`, {
        params: {
            part: "snippet,statistics,contentDetails",
            id: ids.join(","),
            maxResults: ids.length,
            key,
        },
    });
    return data;
};
