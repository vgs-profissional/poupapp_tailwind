export const ProgressBar = ({ percent }) => {
    return (
        <div>
            <div style={{ width: `${percent}%` }}>
                {percent}%
            </div>
        </div>
    )
}