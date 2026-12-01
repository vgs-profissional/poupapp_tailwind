import { Aside } from "./Components/Aside"
import { Container } from "./Components/Container"
import { Main } from "./Components/Main"
import { SearchInput } from "./Components/SearchInput"

function App() {

  return (
    <div className="bg-neutral-background min-h-screen">
      <Container>
        <Aside />
        <Main>
          <SearchInput id='q' />
        </Main>
      </Container>
    </div>
  )
}

export default App
