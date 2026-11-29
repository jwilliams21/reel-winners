import { useEffect, useState } from "react";
import { oscarWinners } from "../data/oscarWinners";
import PosterImage from "./PosterImage";
import { getMovieDetails } from "../services/tmdb";
import { useOscarMovies } from "../hooks/useOscarMovies";

export default function Checklist() {

    useOscarMovies()
    

    return (
        <div>
            <h2>Oscar Checklist</h2>
            {/* <div>
                <ul>
                {oscarWinners.map((movie) => {
                return (
                    <li 
                        key={movie.id}
                    ><input 
                        type="checkbox"
                    />
                        <PosterImage />
                        {movie.title}
                    </li>
                )})}
                </ul>
            </div> */}
        </div>
    )
}

{/* <div>
            <h2>Oscar Checklist</h2>
            <div>
                <ul>
                {oscarWinners.map((movie) => {
                return (
                    <li 
                        key={movie.id}
                    ><input 
                        type="checkbox"
                    />
                        <PosterImage />
                        {movie.title}
                    </li>
                )})}
                </ul>
            </div>
        </div> */}

// Background Color: bg-neutral-900 || bg-zinc-900
//Gold (R & W) Text Color: text-amber-500 || text-amber-400
//White Text Color: text-neutral-100 || text-stone-100