import { Link } from "react-router-dom";
import logo from "../../assets/logo-marvel.png";
import "./header.css";

const Header = () => {
  return (
    <>
      <header>
        <div className="container">
          <Link to="/">
            <img src={logo} alt="logo Marvel" />
          </Link>
          <menu>
            <Link to="/characters">
              <button>Personnages</button>
            </Link>
            <Link to="/comics">
              <button>Comics</button>
            </Link>
            <button>Favoris</button>
          </menu>
        </div>
      </header>
    </>
  );
};

export default Header;
