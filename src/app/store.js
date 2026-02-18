import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/theme/themeSlice";
import videosReducer from "../features/videos/videoSlice";

export const store = configureStore({
    reducer: {
        theme: themeReducer,
        videos: videosReducer,
    },
});
