import { useState } from "react";
import PosterImage from "./PosterImage";
import { useOscarMovies } from "../hooks/useOscarMovies";
import Button from "../ui/Button.jsx";
import { Circle } from "lucide-react";

export default function Checklist() {
    const [watchedIds, setWatchedIds] = useState([]);
    const {movies, oscarWinners} = useOscarMovies();  

    function toggleWatched(id) {
        setWatchedIds((prevIds) => {
        return prevIds.includes(id)
                ? prevIds.filter((watchedId) => watchedId !== id)
                : [...prevIds, id]
        })
    }

    const totalMovies = movies ? movies.length : 0;
    const watchedCount = watchedIds.length > 0 ? watchedIds.length : 0;
    const progressPercentage = totalMovies > 0 ? Math.round((watchedCount / totalMovies) * 100) :  0;
    
    console.log("Movie data: ", movies, oscarWinners)

    return (
        <div className="px-2">
            <h1>Oscar Checklist</h1>
            <h2>{oscarWinners[0].year}</h2>
            <div className="pt-4 pb-22">
                <ul>
                    {movies ? movies.map((movie) => {
                        if (movie.status !== "fulfilled" || !movie.value) return null;
                        
                        const movieData = movie.value;
                        const movieId = movieData.id;
                        const isWatched = watchedIds.includes(movieId)

                        function movieRunHours(runtime) {
                            let totalTime = Number(runtime);
                            let totalhours = totalTime / 60;
                            return Math.floor(totalhours);
                        }

                        function movieRunMin(runtime) {
                            let totalTime = Number(runtime);
                            return totalTime % 60;
                        }

                        return (
                            <li 
                                key={movieId}
                                className={`flex w-full justify-between my-4 items-center
                                ${isWatched ? "opacity-30" : ""}`}
                            >
                                <PosterImage 
                                movie={movieData}
                                className="w-10"
                                />
                                <div className="flex flex-col w-full px-4 py-2 text-sm gap-1">
                                    <div className="text-white">
                                        {movieData.title}
                                    </div>
                                    <div className="text-stone-400 flex gap-2 items-center">
                                        <div>
                                            {movieData.genres[0].name}
                                        </div>
                                        <Circle size={5} />
                                        <div>
                                            {`${movieRunHours(movieData.runtime)} hr ${movieRunMin(movieData.runtime)} min`}
                                        </div>
                                    </div>
                                </div>
                                <Button 
                                type="button"
                                variant={isWatched ? "watched" : "unwatched"}
                                size="sm"
                                onClick={() => toggleWatched(movieId)}
                                >
                                    {isWatched ? "✓ Watched" : "+ Not Yet"}
                                </Button>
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