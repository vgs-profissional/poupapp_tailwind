import { IconSavings } from "../Icons"
import { ProgressBar } from "../ProgressBar"

export const SavingStatus = ({ percent }) => {
    return (
        <div className="flex flex-col gap-10">
            <p className="flex flex-row gap-2 justify-center text-[20px] leading[125%] text-secondary-income items-center "><IconSavings /> Economizar</p>
            <ProgressBar percent={percent} />
        </div>
    )
}