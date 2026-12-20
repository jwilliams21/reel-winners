import { useState, useEffect } from "react";
import { oscarWinners } from "../data/oscarWinners";
import { getMovieDetails } from "../services/tmdb";


export function useOscarMovies() {
    const [movies, setMovies] = useState(null);
    
    useEffect(() => {
        let isMounted = true;

        async function inspectPayload() {
            const movieIds = oscarWinners.map((year) => {
                const movieIdArr = [];
                const categoryEntries = Object.values(year.categories);

                categoryEntries.forEach((cat) => {
                    if (cat?.tmdb_id != null) {
                        movieIdArr.push(cat?.tmdb_id)
                    }
                })

                return movieIdArr;
            }).flat()

            const setMovieIds = new Set(movieIds);
            const uniqueMovieIds = Array.from(setMovieIds);

            if (movieIds.length < 1) {
                console.warn("No movie ids returned");
                return;
            }

            const moviePromises = uniqueMovieIds.map((id) => getMovieDetails(id));
            const settledMovieResults = await Promise.allSettled(moviePromises);
            const fulfilledMovieResults = settledMovieResults.filter((movie) => movie.status === "fulfilled" && movie.value != null)

            if (isMounted && fulfilledMovieResults) {
                setMovies(fulfilledMovieResults);
            }
        }

        inspectPayload();

        return () => {
            isMounted = false;
        }
    }, [])

    return {movies, oscarWinners};
};