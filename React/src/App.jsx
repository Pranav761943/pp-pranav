import { useState, useEffect } from "react";
import "./App.css";
import Header from "./Header";

function App() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDogs = async () => {
      try {
        const temp = [];
        for (let i = 0; i < 12; i++) {
          const res = await fetch("https://dog.ceo/api/breeds/image/random");
          const data = await res.json();
          temp.push(data.message); // dog image URL
        }
        setDogs(temp);
      } catch (err) {
        console.error("Error fetching dog images:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDogs();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>🐾 Loading adorable dogs...</h2>;
  }

  return (
    <div>
      <Header />
      <h2 className="title">🐶 Dog Gallery</h2>
      <div className="dog-grid">
        {dogs.map((img, index) => (
          <div className="dog-card" key={index}>
            <img src={img} alt="dog" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;