import PosterImage from "./PosterImage";
import { useOscarMovies } from "../hooks/useOscarMovies";

export default function Checklist() {
    const movies = useOscarMovies();  
    
    console.log("Movie data: ", movies)

    return (
        <div>
            <h2>Oscar Checklist</h2>
            <div>
                <ul>
                {movies ? movies.map((movie) => {
                return (
                    <li 
                        key={movie.value.id}
                    ><input 
                        type="checkbox"
                    />
                        <PosterImage 
                        movie={movie.value}
                        className="w-10"
                        />
                        {movie.value.title}
                        {movie.value.genres[0].name}
                    </li>
                )})
                :
                <li>No movie data yet...</li>   
                }
                </ul>
            </div>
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