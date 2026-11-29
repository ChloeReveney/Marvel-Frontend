import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Characters from "./pages/Characters/Characters";
import Footer from "./components/Footer/Footer";
import CharactersComics from "./pages/Characters-Comics/CharactersComics";
import Comics from "./pages/Comics/Comics";
import Favorites from "./pages/Favorites/Favorites";

function App() {
  const [favorite, setFavorite] = useState(() => {
    const savedFav = localStorage.getItem("mesFavoris");
    return savedFav ? JSON.parse(savedFav) : [];
  });

  useEffect(() => {
    localStorage.setItem("mesFavoris", JSON.stringify(favorite));
  }, [favorite]);

  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/characters"
            element={
              <Characters favorite={favorite} setFavorite={setFavorite} />
            }
          />
          <Route
            path="/comics"
            element={<Comics favorite={favorite} setFavorite={setFavorite} />}
          />
          <Route
            path="/comics/character/:id"
            element={
              <CharactersComics favorite={favorite} setFavorite={setFavorite} />
            }
          />
          <Route
            path="/favorites"
            element={<Favorites favorite={favorite} />}
          />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
