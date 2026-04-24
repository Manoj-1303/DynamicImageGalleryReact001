import Navbar from "./components/navbar";
import Heading from "./components/heading";
import GalleryCard, { photo } from "./components/profile";

function App() {
  return (
    <div>
      <Navbar />
      <Heading />

      <div className="gallery__card">
        {photo.map(function (item) {
          return (
            <GalleryCard
              key={item.title}
              pho={item.url}
              syn={item.title}
              desc={item.description}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
