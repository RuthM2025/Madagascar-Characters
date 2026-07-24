import Image from "./components/Image";
import "./App.css";
import alexImage from "./images/alex.jpeg";
import gloriaImage from "./images/gloria.jpeg";
import kingJulienImage from "./images/king-julien.jpeg";
import martyImage from "./images/marty.jpeg";
import melmanImage from "./images/melman.jpeg";
import penguinImage from "./images/penguin.jpeg";

const cartoonImages = [
  { src: alexImage, alt: "Alex", width: 220 },
  { src: gloriaImage, alt: "Gloria", width: 220, topAligned: true },
  { src: kingJulienImage, alt: "King Julien", width: 220 },
  { src: martyImage, alt: "Marty", width: 220 },
  { src: melmanImage, alt: "Melman", width: 220 },
  { src: penguinImage, alt: "Penguin", width: 220 },
];

function App() {
  return (
    <main className="app">
      <section className="hero-panel">
        <h1>Madagascar Characters</h1>
        <div className="gallery">
          {cartoonImages.map((image) => (
            <Image key={image.src} {...image} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
