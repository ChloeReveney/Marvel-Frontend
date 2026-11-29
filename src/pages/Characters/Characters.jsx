import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import heroes from "../../assets/marvel_hero.webp";
import { FaHeart } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import "./characters.css";

const Characters = ({ favorite, setFavorite }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [name, setName] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      let filters = "";
      if (name) {
        filters += `&name=${name}`;
      }
      const response = await axios.get(
        `https://site--marvel-backend--4h82kqt9597l.code.run/characters?${filters}&page=${page}`,
      );
      setData(response.data);
      setIsLoading(false);
    };
    fetchData();
  }, [name, page]);

  const addToFavorites = (el) => {
    const alreadyIn = favorite.some((fav) => fav._id === el._id);
    if (!alreadyIn) {
      setFavorite([...favorite, el]);
    }
  };

  const pagination = (count) => {
    const tab = [];
    const numberOfPages = Math.ceil(count / 100);
    for (let i = 1; i <= numberOfPages; i++) {
      tab.push(i);
    }
    return tab;
  };

  return (
    <>
      {isLoading ? (
        <p>Chargement en cours...</p>
      ) : (
        <>
          <main className="character">
            <div className="container">
              <h1>Personnages de l'univers Marvel</h1>
              <section className="search">
                <input
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                  }}
                  placeholder="Rechercher un personnage"
                  className="search-input"
                />
                <FaSearch className="search-icon" />
              </section>
              <section className="heroes">
                {data.results.map((element, index) => {
                  const isHeroFavorite = favorite.some(
                    (fav) => fav._id === element._id,
                  );
                  return (
                    <Link
                      to={`/comics/character/${element._id}`}
                      style={{ textDecoration: "none" }}
                      key={index}
                    >
                      <article>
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
                          <img src={heroes} alt="héros marvel" />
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
                          <h2>{element.name}</h2>
                          {element.description && <p>{element.description}</p>}
                        </div>
                      </article>
                    </Link>
                  );
                })}
              </section>
              <div className="pages">
                {pagination(data.count).map((pageNumber, index) => {
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setPage(pageNumber);
                        window.scrollTo({ top: 0 });
                      }}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>
            </div>
          </main>
        </>
      )}
    </>
  );
};

export default Characters;
