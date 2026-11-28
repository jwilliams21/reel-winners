import React from "react";
import { NavLink } from "react-router-dom";
import { ListChecks, Compass, Astroid } from "lucide-react";

export default function Navbar() {
    const navItems = [
        { name: "Checklist", path: "/checklist", icon: ListChecks },
        { name: "Discover", path: "/discover", icon: Compass },
        { name: "Watchlist", path: "/watchlist", icon: Astroid }
    ]



    //const defaultNavStyle = "flex flex-col items-center gap-1 font-semibold"

    return (
        <nav className="flex justify-center gap-16 align-center pt-3 pb-8 px-2 border-t-2 border-stone-300 text-stone-300 text-sm fixed bottom-0 left-0 right-0">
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

            // <NavLink to="/checklist" className={defaultNavStyle}>
            //     <ListChecks />
            //     <p>Checklist</p>
            // </NavLink>
            // <NavLink to="/discover" className={defaultNavStyle}>
            //     <Compass />
            //     <p>Discover</p>
            // </NavLink>
            // <NavLink to="/watchlist" className={defaultNavStyle}>
            //     <Astroid />
            //     <p>Watchlist</p>
            // </NavLink>

// Background Color: bg-neutral-900 || bg-zinc-900
//Gold (R & W) Text Color: text-amber-500 || text-amber-400
//White Text Color: text-neutral-100 || text-stone-100