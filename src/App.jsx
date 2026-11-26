import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Characters from "./pages/Characters/Characters";
import Footer from "./components/Footer/Footer";
import CharactersComics from "./pages/Characters-Comics/CharactersComics";
import Comics from "./pages/Comics/Comics";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/comics" element={<Comics />} />
          <Route path="/comics/character/:id" element={<CharactersComics />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
