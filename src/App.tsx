import Card from "./components/Card";
import Container from "./components/Container";
import Footer from "./components/Footer";

const sampleItem = {
  id: 1,
  name: "Wireless Headphones",
  image: "https://placehold.co/200x150",
  description: "Noise-cancelling over-ear headphones with 30h battery life",
  price: 79.99,
};

function App() {
  return (
    <div>
      <header>
        <h1>Card Gallery</h1>
      </header>

      <Container>
        <Card item={sampleItem} />
      </Container>

      <Footer />
    </div>
  );
}

export default App;
