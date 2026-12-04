import React from "react";
import { NavLink } from "react-router-dom";
import { ListChecks, Compass, Astroid } from "lucide-react";

export default function Navbar() {
    const navItems = [
        { name: "Checklist", path: "/checklist", icon: ListChecks },
        { name: "Discover", path: "/discover", icon: Compass },
        { name: "Watchlist", path: "/watchlist", icon: Astroid }
    ]

    return (
        <nav className="flex justify-center gap-16 align-center py-3 px-2 bg-stone-900 border-t-2 border-stone-300/25 text-stone-300 text-sm fixed bottom-0 left-0 right-0 z-50">
            {navItems.map((item) => {
            return (
                <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) => 
                `${isActive ? "text-amber-400 opacity-70" : "opacity-25"}`
                }   
                >
                    <div className="flex flex-col items-center gap-1 font-semibold">
                        {React.createElement(item.icon)}
                        {item.name}
                    </div>
                </NavLink>
            )})}
        </nav>
    )
}