export const ProgressBar = ({ percent }) => {
    return (
        <div className="bg-neutral-darker rounded-lg overflow-hidden w-full h-10 " >
            <div className="
            bg-primary-highlight 
            text-center 
            text-base
            leading-[120%]
            rounded-l-lg 
            h-full 
            flex 
            justify-center 
            items-center 
            min-w-[10%]
            transition-all
            duration-300
            ease-in-out
            "
                style={{ width: `${percent}%` }}>
                {percent}%
            </div>
        </div>
    )
}