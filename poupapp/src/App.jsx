import { Aside } from "./Components/Aside"
import { Container } from "./Components/Container"

function App() {

  return (
    <div className="bg-neutral-background min-h-screen">
      <Container>
        <Aside />
        <Main>

        </Main>
      </Container>
    </div>
  )
}

export default App
