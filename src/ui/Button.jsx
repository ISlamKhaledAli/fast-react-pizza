import { Link } from "react-router-dom";

function Button({children, disabled, to, type, onClick}) {
    const base = 'bg-yellow-400 text-sm uppercase font-semibold text-stone-800 inline-block tracking-wide rounded-full hover:bg-yellow-300 transition-colors duration-300 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed '

    const styles = {
       primary: base + 'py-3 px-4 sm:px-6 sm:py-4 text-sm',
       small: base + 'py-2 px-4 md:px-5 md:py-2.5 text-xs',
       secondary: 'bg-transparent border-2 border-stone-300 py-2.5 px-3.5 sm:px-5 sm:py-2.5 uppercase font-semibold text-stone-400 inline-block tracking-wide rounded-full hover:bg-stone-300 hover:text-stone-800 transition-colors duration-300 focus:text-stone-800 focus:outline-none focus:ring focus:ring-stone-200 focus:ring-offset-2 disabled:cursor-not-allowed ',
       round: base + 'py-1 px-2.5 md:px-3.5 md:py-2 text-sm'
    }
    
    if(to) return (
        <Link to={to} className={styles[type]}>
            {children}
        </Link>
    )
    return (
        <>
        {onClick ? (
            <button disabled={disabled} className={styles[type]} onClick={onClick}>
            {children}
        </button>
        )
        : (
            <button disabled={disabled} className={styles[type]}>
            {children}  
        </button>
        )}
        </>
    )
}

export default Button
