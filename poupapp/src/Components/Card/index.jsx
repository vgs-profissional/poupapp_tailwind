const Card = ({ children }) => {
    return (
        <div className="bg-neutral-surface rounded-3xl flex flex-col ">
            {children}
        </div>
    )
}
export const CardHeader = ({ children }) => {
    return (
        <div className="
        text-xl 
        text-center
        font-bold 
        text-neutral-text 
        bg-neutral-header 
        p-4
        rounded-t-3xl
        ">
            {children}
        </div>
    )
}
export const CardBody = ({ children }) => {
    return (
        <div className=" py-6 px-4 flex flex-col justify-center grow ">
            {children}
        </div>
    )
}
Card.Header = CardHeader
Card.Body = CardBody

export default Card