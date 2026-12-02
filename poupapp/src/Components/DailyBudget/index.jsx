const formater = Intl.NumberFormat('pt-BR', { style: "currency", currency: 'BRL' })
export const DailyBudget = ({ value }) => {
    return (
        <p className="text-primary-highlight text-center font-bold text-[39px] leading-[125%] ">
            {formater.format(value)}
        </p>
    )
}