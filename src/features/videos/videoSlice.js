import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchPopularAPI, searchVideosAPI, fetchVideoDetailsAPI, fetchCommentsAPI, fetchRelatedVideosAPI, fetchChannelsAPI } from "../../api/youtube";
export const fetchComments = createAsyncThunk(
    "videos/comments",
    async (videoId) => {
        return await fetchCommentsAPI(videoId);
    }
);
export const fetchChannels = createAsyncThunk(
    "videos/fetchChannels",
    async (channelIds) => {
        const csv = channelIds.join(",");
        return await fetchChannelsAPI(csv);
    }
);

export const fetchRelatedVideos = createAsyncThunk(
    "videos/related",
    async ({ videoId, pageToken }) => {
        return await fetchRelatedVideosAPI(videoId, pageToken);
    }
);


export const fetchPopular = createAsyncThunk("videos/fetchPopular", async (pageToken) => {
    return await fetchPopularAPI(pageToken);
});

export const searchVideos = createAsyncThunk("videos/search", async ({ q, pageToken }) => {
    return await searchVideosAPI(q, pageToken);
});

export const fetchVideoDetails = createAsyncThunk("videos/details", async (id) => {
    return await fetchVideoDetailsAPI(id);
});

const videosSlice = createSlice({
    name: "videos",
    initialState: {
        list: [],
        loading: false,
        nextPageToken: "",
        query: "",
        selected: null,
        selectedLoading: false,
        error: null,
        comments: [],
        commentsLoading: false,
        related: [],
        relatedLoading: false,
        relatedNextPageToken: "", channelsMap: {}, // { channelId: logoUrl }
        channelsLoading: false,


    },
    reducers: {
        clearSelected: (state) => {
            state.selected = null;
        },
        setQuery: (state, action) => {
            state.query = action.payload;
        },
        resetList: (state) => {
            state.list = [];
            state.nextPageToken = "";
            state.error = null;
        }, clearRelated: (state) => {
            state.related = [];
            state.relatedNextPageToken = "";
        },

    },
    extraReducers: (builder) => {
        builder
            // popular
            .addCase(fetchPopular.pending, (s) => { s.loading = true; s.error = null; })
            .addCase(fetchPopular.fulfilled, (s, a) => {
                s.loading = false;
                s.nextPageToken = a.payload.nextPageToken || "";
                s.list = [...s.list, ...(a.payload.items || [])];
            })
            .addCase(fetchPopular.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

            // search
            .addCase(searchVideos.pending, (s) => { s.loading = true; s.error = null; })
            .addCase(searchVideos.fulfilled, (s, a) => {
                s.loading = false;
                s.nextPageToken = a.payload.nextPageToken || "";
                s.list = [...s.list, ...(a.payload.items || [])];
            })
            .addCase(searchVideos.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

            // details
            .addCase(fetchVideoDetails.pending, (s) => { s.selectedLoading = true; })
            .addCase(fetchVideoDetails.fulfilled, (s, a) => {
                s.selectedLoading = false;
                s.selected = a.payload.items?.[0] || null;
            })
            .addCase(fetchComments.pending, (s) => {
                s.commentsLoading = true;
            })
            .addCase(fetchComments.fulfilled, (s, a) => {
                s.commentsLoading = false;
                s.comments = a.payload.items || [];
            })
            .addCase(fetchComments.rejected, (s) => {
                s.commentsLoading = false;
            }).addCase(fetchRelatedVideos.pending, (s) => {
                s.relatedLoading = true;
            })
            .addCase(fetchRelatedVideos.fulfilled, (s, a) => {
                s.relatedLoading = false;
                s.relatedNextPageToken = a.payload.nextPageToken || "";
                s.related = [...s.related, ...(a.payload.items || [])];
            })
            .addCase(fetchRelatedVideos.rejected, (s) => {
                s.relatedLoading = false;
            })
            .addCase(fetchChannels.pending, (s) => {
  s.channelsLoading = true;
})
.addCase(fetchChannels.fulfilled, (s, a) => {
  s.channelsLoading = false;

  const items = a.payload.items || [];
  for (const ch of items) {
    const id = ch.id;
    const logo = ch.snippet?.thumbnails?.default?.url || "";
    if (id && logo) s.channelsMap[id] = logo;
  }
})
.addCase(fetchChannels.rejected, (s) => {
  s.channelsLoading = false;
})
.addCase(fetchVideoDetails.rejected, (s) => { s.selectedLoading = false; });

    },
});

export const { clearSelected, setQuery, resetList, clearRelated } = videosSlice.actions;
export default videosSlice.reducer;
