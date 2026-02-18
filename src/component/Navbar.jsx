import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery } from "../features/videos/videoSlice.js";
import { toggleTheme } from "../features/theme/themeSlice";
import { useNavigate } from "react-router-dom";
import {
    Menu,
    Video,
    Bell,
    UserCircle,
    Search,
    Sun,
    Moon,
} from "lucide-react";

export default function Navbar({ onMenuClick }) {
    const [q, setQ] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const mode = useSelector((state) => state.theme.mode); // "dark" | "light"

    const submit = (e) => {
        e.preventDefault();
        dispatch(setQuery(q.trim()));
        navigate("/");
    };

    return (
        <header className="sticky top-0 z-50 backdrop-blur border-b h-16 bg-white/90 dark:bg-zinc-950/90 dark:border-zinc-800">
            <div className="h-full max-w-[1400px] mx-auto px-4 flex items-center gap-4">
                {/* Left */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={onMenuClick}
                        className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-900 flex items-center justify-center"
                        aria-label="Menu"
                    >
                        <Menu className="w-5 h-5 text-gray-900 dark:text-white" />
                    </button>

                    <button
                        onClick={() => {
                            dispatch(setQuery(""));
                            navigate("/");
                        }}
                        className="flex items-center gap-2 font-black text-lg md:text-xl text-gray-900 dark:text-white"
                    >
                        <span className="px-2 py-1 rounded-lg bg-black text-white text-sm md:text-base">
                            ▶
                        </span>
                        <span>
                            YouTube<span className="text-red-600">Clone</span>
                        </span>
                    </button>
                </div>

                {/* Center Search */}
                <form onSubmit={submit} className="flex-1 flex justify-center">
                    <div className="w-full max-w-2xl flex">
                        <input
                            className="w-full border border-gray-300 dark:border-zinc-800 rounded-l-full px-5 py-2.5 outline-none focus:border-blue-500 bg-white dark:bg-zinc-950 text-gray-900 dark:text-white placeholder:text-gray-400"
                            placeholder="Search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="border border-l-0 border-gray-300 dark:border-zinc-800 rounded-r-full px-4 py-2.5 bg-gray-50 dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800 transition flex items-center gap-2 text-gray-900 dark:text-white"
                        >
                            <Search className="w-4 h-4" />
                            <span className="hidden sm:inline">Search</span>
                        </button>
                    </div>
                </form>

                {/* Right */}
                <div className="flex items-center gap-2">
                    {/* ✅ Theme Toggle */}
                    <button
                        onClick={() => dispatch(toggleTheme())}
                        className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-900 flex items-center justify-center"
                        aria-label="Toggle theme"
                        title="Toggle theme"
                    >
                        {mode === "dark" ? (
                            <Sun className="w-5 h-5 text-white" />
                        ) : (
                            <Moon className="w-5 h-5 text-gray-900" />
                        )}
                    </button>

                    {/* Desktop icons */}
                    <button className="hidden md:flex w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-900 items-center justify-center">
                        <Video className="w-5 h-5 text-gray-900 dark:text-white" />
                    </button>

                    <button className="hidden md:flex w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-900 items-center justify-center">
                        <Bell className="w-5 h-5 text-gray-900 dark:text-white" />
                    </button>

                    <button className="hidden md:flex w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-900 items-center justify-center">
                        <UserCircle className="w-6 h-6 text-gray-900 dark:text-white" />
                    </button>
                </div>
            </div>
        </header>
    );
}
