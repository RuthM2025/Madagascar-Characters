// Author: Ruth Murage
// Date: 2026-07-24
// Assignment: Madagascar Characters

import Image from "./components/Image";
import "./App.css";
import alexImage from "./images/alex.jpeg";
import gloriaImage from "./images/gloria.jpeg";
import kingJulienImage from "./images/king-julien.jpeg";
import martyImage from "./images/marty.jpeg";
import melmanImage from "./images/melman.jpeg";
import penguinImage from "./images/penguin.jpeg";

// cartoonImages: the gallery's data source. Each entry describes one
// character card and is spread as props into <Image>.
//   src        (module import) - the bundled image file to render
//   alt        (string)        - accessible/alt text for the image
//   width      (number)        - render width in pixels
//   topAligned (boolean, opt.) - true crops the image from the top instead
//                                of the center
const cartoonImages = [
  { src: alexImage, alt: "Alex", width: 220 },
  { src: gloriaImage, alt: "Gloria", width: 220, topAligned: true },
  { src: kingJulienImage, alt: "King Julien", width: 220 },
  { src: martyImage, alt: "Marty", width: 220 },
  { src: melmanImage, alt: "Melman", width: 220 },
  { src: penguinImage, alt: "Penguin", width: 220 },
];

// App: top-level component. Takes no props/input and renders the page
// heading plus a responsive grid gallery of the Madagascar characters.
function App() {
  return (
    <main className="app">
      <section className="hero-panel">
        <h1>Madagascar Characters</h1>
        <div className="gallery">
          {/* Loop over cartoonImages and render one Image component per
              character, reusing the same component for every card. */}
          {cartoonImages.map((image) => (
            <Image key={image.src} {...image} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
