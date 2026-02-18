import axios from "axios";

const BASE = "https://www.googleapis.com/youtube/v3";
const key = import.meta.env.VITE_YT_KEY;

export const fetchPopularAPI = async (pageToken = "") => {
    const params = {
        part: "snippet",
        chart: "mostPopular",
        regionCode: "IN",
        maxResults: 20,
        key,
    };
    if (pageToken) params.pageToken = pageToken;
    const { data } = await axios.get(`${BASE}/videos`, { params });
    return data;
};

export const searchVideosAPI = async (q, pageToken = "") => {
    const params = {
        part: "snippet",
        q,
        type: "video",
        maxResults: 20,
        key,
    };
    if (pageToken) params.pageToken = pageToken;
    const { data } = await axios.get(`${BASE}/search`, { params });
    return data;
};

export const fetchVideoDetailsAPI = async (id) => {
    const params = { part: "snippet,statistics", id, key };
    const { data } = await axios.get(`${BASE}/videos`, { params });
    return data;
};


export const fetchCommentsAPI = async (videoId) => {
    const params = {
        part: "snippet,replies",
        videoId,
        maxResults: 20,
        key,
    };

    const { data } = await axios.get(`${BASE}/commentThreads`, { params });
    return data;
};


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

export const fetchChannelsAPI = async (channelIdsCsv) => {
    const params = {
        part: "snippet",
        id: channelIdsCsv, // comma separated ids
        maxResults: 50,
        key,
    };

    const { data } = await axios.get(`${BASE}/channels`, { params });
    return data;
};
