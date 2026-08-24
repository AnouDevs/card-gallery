import { useState, useEffect } from "react";
import Card from "./components/Card";
import Container from "./components/Container";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import { fetchPhotos, type Photo } from "./api";

function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchPhotos().then((data) => setPhotos(data));
  }, []);

  const filteredPhotos = photos.filter((photo) =>
    photo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <header>
        <h1>Card Gallery</h1>
      </header>

      <SearchBar onSearch={setSearchTerm} />

      <Container>
        {filteredPhotos.map((photo) => (
          <Card
            key={photo.id}
            item={{
              id: photo.id,
              name: photo.title,
              description: "A beautiful photo",
              image: photo.url,
              price: 0,
            }}
          />
        ))}
      </Container>

      <Footer />
    </div>
  );
}

export default App;