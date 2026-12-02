const formater = Intl.NumberFormat('pt-BR', { style: "currency", currency: 'BRL' })
export const DailyBudget = ({ value }) => {
    return (
        <p>
            {formater.format(value)}
        </p>
    )
}