export const Button = ({ children }) => {
    return (
        <div className="
        flex 
        flex-row 
        items-center 
        gap-2 
        rounded-3xl 
        border 
        border-neutral-text 
        text-neutral-text
        text-center
        justify-center
        max-w-57
        py-2.5
        px-6
        hover:opacity-[0.8]
        hover:cursor-pointer
        ">
            {children}
        </div>
    )
}