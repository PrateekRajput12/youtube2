import { NavLink } from "react-router-dom";
import { Home, Flame, Tv, Library, History } from "lucide-react";

const Item = ({ to, label, Icon, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            [
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                "text-gray-700 dark:text-zinc-200",
                isActive
                    ? "bg-gray-100 text-gray-900 dark:bg-zinc-900 dark:text-white"
                    : "hover:bg-gray-100 dark:hover:bg-zinc-900",
            ].join(" ")
        }
    >
        <Icon className="w-5 h-5 shrink-0 text-gray-600 dark:text-zinc-300" />
        <span className="truncate">{label}</span>
    </NavLink>
);

export default function Sidebar({ open, onClose }) {
    const handleClose = () => {
        if (window.innerWidth < 768) onClose?.();
    };

    return (
        <>
            {/* overlay */}
            <div
                onClick={handleClose}
                className={[
                    "md:hidden fixed inset-0 z-40 transition-opacity",
                    "bg-black/40 dark:bg-black/60",
                    open ? "opacity-100" : "opacity-0 pointer-events-none",
                ].join(" ")}
            />

            <aside
                className={[
                    "fixed md:sticky left-0 z-50 md:z-10",
                    "top-16 h-[calc(100vh-64px)]",
                    "w-72 md:w-64 shrink-0",
                    "bg-white dark:bg-zinc-950",
                    "border-r border-gray-200 dark:border-zinc-800",
                    "p-3",
                    "transition-transform duration-300 ease-out",
                    "shadow-xl md:shadow-none",
                    open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
                ].join(" ")}
            >
                <div className="h-full overflow-y-auto pr-1">
                    <div className="space-y-1">
                        <Item to="/" label="Home" Icon={Home} onClick={handleClose} />
                        <Item to="/" label="Trending" Icon={Flame} onClick={handleClose} />
                        <Item to="/" label="Subscriptions" Icon={Tv} onClick={handleClose} />

                        <div className="my-3 border-t border-gray-200 dark:border-zinc-800" />

                        <Item to="/" label="Library" Icon={Library} onClick={handleClose} />
                        <Item to="/" label="History" Icon={History} onClick={handleClose} />
                    </div>
                </div>
            </aside>
        </>
    );
}
