import { Link } from "react-router-dom";
import "./home.css";

const Home = () => {
  return (
    <>
      <main className="home">
        <div className="container">
          <h1>Bienvenue dans le Marvel Cinematic Universe !</h1>
          <div className="discover">
            <Link to="/characters" style={{ textDecoration: "none" }}>
              <p>Découvrir les personnages</p>
            </Link>
            <Link to="/comics" style={{ textDecoration: "none" }}>
              <p>Découvrir les comics</p>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
