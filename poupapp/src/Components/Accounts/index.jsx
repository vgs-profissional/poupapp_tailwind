import { IconBank } from "../Icons"

export const Accounts = ({ bankAccount }) => {
    const formatter = Intl.NumberFormat('pt-BR', { style: "currency", currency: 'BRL' })

    return (
        <div className="text-neutral-text flex flex-row justify-between items-center">
            <div>
                <p className="font-bold flex flex-row items-center gap-2"><IconBank />{bankAccount.bank}</p>
            </div>
            <div>
                <p className="font-bold">Saldo</p>
                <p>{formatter.format(bankAccount.balance)}</p>
            </div>
        </div>
    )
}