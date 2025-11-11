import { forwardRef } from "react";
import { NavLink } from "react-router-dom";

import { navbarLinks } from "@/constants";

import logoLight from "@/assets/logo-light.svg";
import logoDark from "@/assets/logo-dark.svg";

import { cn } from "@/utils/cn";

import PropTypes from "prop-types";

export const Sidebar = forwardRef(({ collapsed }, ref) => {
    return (
        <aside
    ref={ref}
    className={cn(
        "fixed z-[100] flex h-full w-[240px] flex-col border-r bg-white shadow-md transition-all duration-300 dark:border-slate-800 dark:bg-slate-900",
        collapsed ? "md:w-[70px] md:items-center" : "md:w-[240px]",
        collapsed ? "max-md:-left-full" : "max-md:left-0"
    )}
>
    <div className="flex items-center gap-x-3 px-4 py-5 border-b border-slate-200 dark:border-slate-700">
        <img src={logoLight} alt="Logo" className="dark:hidden h-6" />
        <img src={logoDark} alt="Logo" className="hidden dark:block h-6" />
        {!collapsed && (
            <p className="text-xl font-semibold tracking-wide text-slate-900 dark:text-slate-50 transition-colors">
                Dummy
            </p>
        )}
    </div>

    <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 custom-scroll">
        {navbarLinks.map((navbarLink) => (
            <nav
                key={navbarLink.title}
                className={cn("mt-4", collapsed && "md:items-center")}
            >
                <p
                    className={cn(
                        "text-xs uppercase tracking-widest font-semibold text-slate-500 px-2 mb-2",
                        collapsed && "text-center w-full"
                    )}
                >
                    {navbarLink.title}
                </p>

                <div className="flex flex-col gap-2">
                    {navbarLink.links.map((link) => (
                        <NavLink
                            key={link.label}
                            to={link.path}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                                    isActive
                                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100"
                                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
                                    collapsed && "md:justify-center md:px-2"
                                )
                            }
                        >
                            <link.icon size={22} className="shrink-0" />
                            {!collapsed && (
                                <span className="whitespace-nowrap">
                                    {link.label}
                                </span>
                            )}
                        </NavLink>
                    ))}
                </div>
            </nav>
        ))}
    </div>
</aside>

    );
});

Sidebar.displayName = "Sidebar";

Sidebar.propTypes = {
    collapsed: PropTypes.bool,
};
