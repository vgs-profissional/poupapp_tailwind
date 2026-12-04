import { Aside } from "./Components/Aside"
import Card from "./Components/Card"
import { Container } from "./Components/Container"
import { DailyBudget } from "./Components/DailyBudget"
import { Main } from "./Components/Main"
import { SavingStatus } from "./Components/SavingStatus"
import { SearchInput } from "./Components/SearchInput"
import { TransactionList } from "./Components/TransactionList"
import { Typography } from "./Components/Typography"

function App() {

  return (
    <div className="bg-neutral-background min-h-screen">
      <Container>
        <Aside />
        <Main>
          <SearchInput id='q' />
          <div>
            <Typography variant={'h1'}>
              Olá, Vini!
            </Typography>
            <Typography variant={'body'}>
              Veja como estão suas finanças hoje.
            </Typography>
          </div>
          <section className="grid grid-cols-2 items-stretch gap-6 " >
            <Card>
              <Card.Header>
                Orçamento diário disponível:
              </Card.Header>
              <Card.Body>
                <DailyBudget value={200.45} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Progresso da meta financeira
              </Card.Header>
              <Card.Body>
                <SavingStatus percent={67} />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Movimentação financeira
              </Card.Header>
              <Card.Body>
                <TransactionList />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Minhas contas
              </Card.Header>
              <Card.Body>
                <p>R$200</p>
                <p>R$200</p>
                <p>R$200</p>
                <p>R$200</p>
                <p>R$200</p>
                <p>R$200</p>
                <p>R$200</p>
                <p>R$200</p>
                <p>R$200</p>
              </Card.Body>
            </Card>
          </section>
        </Main>
      </Container>
    </div>
  )
}

export default App
