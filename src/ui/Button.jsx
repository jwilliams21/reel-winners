

export default function Button({ children, onClick, variant }) {
    const variants = {
        watched: "border border-stone-300/25 text-stone-900/95 bg-emerald-500",
        unwatched: "border border-amber-400/25 bg-amber-400/75 text-stone-900/95"
    }

    return (
        <button onClick={onClick} className={`font-bold px-1 text-sm whitespace-nowrap rounded-lg h-10 ${variants[variant]}`}>
            {children}
        </button>
    )
}