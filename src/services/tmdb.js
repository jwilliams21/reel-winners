

const BASE_URL = "https://api.themoviedb.org/3";
const TMDB_TOKEN = import.meta.env.VITE_TMDB_READ_TOKEN;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

const fetchOptions = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${TMDB_TOKEN}`
    },
}

export function getMoviePosterUrl(posterPath, size = "w342") {
    if(!posterPath) return null;
    return `${IMAGE_BASE_URL}/${size}${posterPath}`
}

export async function getMovieDetails(movieID) {
    if (!movieID) return null;

    try {
        const response = await fetch(
            `${BASE_URL}/movie/${movieID}?append_to_response=credits`,
            fetchOptions
        )

        if (!response.ok) {
            throw new Error(`TMDB API Error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Failed to fetch movie details: ", error);
        return null;
    }
}