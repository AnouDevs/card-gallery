import Card from "./components/Card";
import Container from "./components/Container";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <header>
        <h1>Card Gallery</h1>
      </header>

      <Container>
        <Card />
      </Container>

      <Footer />
    </div>
  );
}

export default App;
