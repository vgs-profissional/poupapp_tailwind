import { Accounts } from "../Accounts"
import { Button } from "../Button"
import { IconWallet } from "../Icons"

export const Banks = () => {
    const accounts = [
        { "bank": "Anybank", "balance": 1200 },
        { "bank": "Bytebank", "balance": 800 },
        { "bank": "Switch Bank", "balance": 1800 },
        { "bank": "Switch Bank", "balance": 1800 },
    ]
    return (
        <div>
            <ul className={`${((accounts.length) < 4) ? 'mb-19' : ''}`}>
                {accounts.map((item, index) => {
                    return (
                        <li key={index} className="flex flex-col pt-4 gap-4 ">
                            <Accounts bankAccount={item} />
                            <hr className={`text-neutral-header
                                ${((index === accounts.length - 1) ? 'hidden' : '')}`} />
                        </li>
                    )
                })}
            </ul>
            <div className="flex flex-col justify-center items-center pt-12">
                <Button className="">
                    <IconWallet /> Adicionar conta
                </Button>
            </div>
        </div>
    )
}