import { useState } from "react";
import Card from "./components/Card";
import Container from "./components/Container";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";

const items = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "https://placehold.co/200x150",
    description: "Noise-cancelling over-ear headphones with 30h battery life",
    price: 79.99,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    image: "https://placehold.co/200x150",
    description: "RGB backlit keyboard with hot-swappable switches",
    price: 129.99,
  },
  {
    id: 3,
    name: "Portable Speaker",
    image: "https://placehold.co/200x150",
    description: "Waterproof Bluetooth speaker with 12h playtime",
    price: 49.99,
  },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <header>
        <h1>Card Gallery</h1>
      </header>

      <SearchBar onSearch={setSearchTerm} />

      <Container>
        {filteredItems.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </Container>

      <Footer />
    </div>
  );
}

export default App;