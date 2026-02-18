import { Outlet } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

export default function Layout() {
    const [open, setOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-zinc-100">
            <Navbar onMenu={() => setOpen((v) => !v)} />

            <div className="max-w-[1400px] mx-auto px-3 sm:px-4">
                <div className="flex gap-4">
                    <Sidebar open={open} onClose={() => setOpen(false)} />

                    {/* main */}
                    <main className="flex-1 py-4">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
}
