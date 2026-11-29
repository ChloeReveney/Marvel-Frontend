import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import comics from "../../assets/marvel-comics.jpg";
import { FaHeart } from "react-icons/fa6";
import "./charactersComics.css";

const CharactersComics = ({ favorite, setFavorite }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `https://site--marvel-backend--4h82kqt9597l.code.run/comics/character/${id}`,
      );
      setData(response.data);
      setIsLoading(false);
      console.log(data);
    };
    fetchData();
  }, []);

  const addToFavorites = (el) => {
    const alreadyIn = favorite.some((fav) => fav._id === el._id);
    if (!alreadyIn) {
      setFavorite([...favorite, el]);
    }
  };

  return (
    <>
      {isLoading ? (
        <p>Chargement en cours...</p>
      ) : (
        <>
          <main className="character-comics">
            <div className="container">
              <section>
                {data.comics.map((element, index) => {
                  const isHeroFavorite = favorite.some(
                    (fav) => fav._id === element._id,
                  );
                  return data.comics.length > 0 ? (
                    <article key={index}>
                      {element.thumbnail.path +
                        "." +
                        element.thumbnail.extension !==
                      "http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available.jpg" ? (
                        <img
                          src={
                            element.thumbnail.path +
                            "." +
                            element.thumbnail.extension
                          }
                          alt="image du héros"
                        />
                      ) : (
                        <img src={comics} alt="image d'un comics" />
                      )}
                      <div className="article-text">
                        <button
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            addToFavorites(element);
                          }}
                          className="heart"
                          style={{ display: isHeroFavorite && "none" }}
                        >
                          Ajouter à mes favoris <FaHeart />
                        </button>
                        <h2>{element.title}</h2>
                        {element.description && (
                          <p>{element.description.slice(0, 300) + "..."}</p>
                        )}
                      </div>
                    </article>
                  ) : (
                    <p>
                      Oups, apparemment ce personnage n'apparait dans aucun
                      comics !
                    </p>
                  );
                })}
              </section>
              <div>
                <Link to="/characters">
                  <button>Revenir aux personnages</button>
                </Link>
              </div>
            </div>
          </main>
        </>
      )}
    </>
  );
};

export default CharactersComics;
