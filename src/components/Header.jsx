import fullLogo from '../assets/reelWinners_fullLogo.png'

export default function Header() {

    return (
        <div className="w-full">
            <img src={fullLogo} width={170} className="mx-auto" />
        </div>
    )
}

// Background Color: bg-zinc-900
//Gold (R & W) Text Color: text-amber-500 || text-amber-400
//White Text Color: text-stone-100