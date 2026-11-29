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

            console.log("Movie Ids: ", movieIds)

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

    return movies;
}

// const [sampleMovie, setSampleMovie] = useState(null);

// useEffect(() => {
//     let isMounted = true;

//     async function inspectPayload() {
//         const firstEntry = oscarWinners[2];
//         const movieId = firstEntry?.categories?.best_picture?.tmdb_id;

//         if (!movieId) {
//             console.warn("No tmdb_id found for this entry yet - try index 1 or another category");
//             return;
//         }

//         const details = await getMovieDetails(movieId);

//         if (isMounted && details) {
//             setSampleMovie(details)
//         }
//     }

//     inspectPayload()

//     return () => {
//         isMounted = false
//     }
// }, [])

// if (!sampleMovie) {
//     return (
//         <p>
//             Checking console for TMDB payload...
//         </p>
//     )
// }