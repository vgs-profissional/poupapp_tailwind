const Card = ({ children }) => {
    return (
        <div className="max-w-108.75 ">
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
        <div className="bg-neutral-surface py-6 px-4 rounded-b-3xl">
            {children}
        </div>
    )
}
Card.Header = CardHeader
Card.Body = CardBody

export default Card