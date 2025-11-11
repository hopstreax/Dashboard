import { useTheme } from "@/hooks/use-theme";

import { Bell, ChevronsLeft, Moon, Search, Sun } from "lucide-react";

import profileImg from "@/assets/profile-image.png";

import PropTypes from "prop-types";

export const Header = ({ collapsed, setCollapsed }) => {
    const { theme, setTheme } = useTheme();

    return (
        <header className="relative z-10 flex h-[60px] items-center justify-between bg-white px-4 shadow-sm transition-colors dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
    {/* Sidebar Toggle & Search */}
    <div className="flex items-center gap-x-4">
        <button
            className="size-10 flex items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            onClick={() => setCollapsed(!collapsed)}
        >
            <ChevronsLeft className={collapsed ? "rotate-180 transition-transform" : "transition-transform"} />
        </button>

        <div className="relative hidden sm:flex items-center bg-slate-100 dark:bg-slate-800 rounded-md px-3 py-1 w-64">
            <Search size={18} className="text-slate-400" />
            <input
                type="text"
                name="search"
                id="search"
                placeholder="Search..."
                className="ml-2 flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
            />
        </div>
    </div>

    {/* Theme Toggle, Notification, Profile */}
    <div className="flex items-center gap-x-4">
        <button
            className="size-10 flex items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
            <Sun size={20} className="dark:hidden text-yellow-500" />
            <Moon size={20} className="hidden dark:block text-slate-200" />
        </button>

        <button className="size-10 flex items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            <Bell size={20} className="text-slate-600 dark:text-slate-300" />
        </button>

        <button className="size-10 rounded-full overflow-hidden border-2 border-slate-300 dark:border-slate-600 transition-all hover:scale-105">
            <img
                src={profileImg}
                alt="profile image"
                className="size-full object-cover"
            />
        </button>
    </div>
</header>

    );
};

Header.propTypes = {
    collapsed: PropTypes.bool,
    setCollapsed: PropTypes.func,
};
