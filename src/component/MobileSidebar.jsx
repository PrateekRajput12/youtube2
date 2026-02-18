import { NavLink } from "react-router-dom";
import {
    Home,
    Video,
    Tv,
    Library,
    History,
    Clock,
    ThumbsUp,
    X,
} from "lucide-react";

const MobileItem = ({ to, label, Icon, onClose }) => {
    return (
        <NavLink
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition ${isActive ? "bg-gray-100 text-gray-900" : "text-gray-700 hover:bg-gray-100"
                }`
            }
        >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
        </NavLink>
    );
};

export default function MobileSidebar({ open, onClose }) {
    return (
        <>
            {open && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                />
            )}

            <div
                className={`fixed top-0 left-0 h-full w-[270px] bg-white z-50 md:hidden
        transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="h-16 flex items-center justify-between px-4 border-b">
                    <div className="font-black">
                        YouTube<span className="text-red-600">Clone</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-3 space-y-1">
                    <MobileItem to="/" label="Home" Icon={Home} onClose={onClose} />
                    <MobileItem to="/" label="Shorts" Icon={Video} onClose={onClose} />
                    <MobileItem to="/" label="Subscriptions" Icon={Tv} onClose={onClose} />

                    <div className="my-3 border-t" />

                    <MobileItem to="/" label="Library" Icon={Library} onClose={onClose} />
                    <MobileItem to="/" label="History" Icon={History} onClose={onClose} />
                    <MobileItem to="/" label="Watch later" Icon={Clock} onClose={onClose} />
                    <MobileItem to="/" label="Liked videos" Icon={ThumbsUp} onClose={onClose} />
                </div>
            </div>
        </>
    );
}
