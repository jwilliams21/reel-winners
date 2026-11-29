import { getMoviePosterUrl } from '../services/tmdb.js';

export default function ProjectImage({ movie, size = "w342", className = "" }) {
    const posterUrl = getMoviePosterUrl(movie?.poster_path, size);

    if(!posterUrl) {
        return (
            <div>
                No Poster
            </div>
        )
    }

    return (
        <img
            src={posterUrl}
            alt={movie?.title ? `${movie.title} poster` : "Movie poster"}
            loading="lazy"
            className={`${className}`}
        />
    )
}