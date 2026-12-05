export const TransactionItem = ({ item }) => {
    const formatter = Intl.NumberFormat('pt-BR', { style: "currency", currency: 'BRL' })

    return (
        <div className="flex justify-between gap-2">
            <div className={`text-[15px] 
                ${(item.value < 0) ? 'text-secondary-expense' : 'text-secondary-income'}`}>
                <p className="font-bold  ">{item.description}</p>
                <p>{formatter.format(item.value)}</p>
            </div>
            <div className="flex items-center">
                <p className="text-neutral-text ">
                    {new Date(item.date).toLocaleDateString('pt-BR')}
                </p>
            </div>
        </div >
    )
}