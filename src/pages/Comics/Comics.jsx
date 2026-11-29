import axios from "axios";
import { useState, useEffect } from "react";
import comics from "../../assets/marvel-comics.jpg";
import { FaSearch } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import "./comics.css";

const Comics = ({ favorite, setFavorite }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [title, setTitle] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      let filters = "";
      if (title) {
        filters += `&title=${title}`;
      }
      const response = await axios.get(
        `https://site--marvel-backend--4h82kqt9597l.code.run/comics?${filters}&page=${page}`,
      );
      setData(response.data);
      setIsLoading(false);
    };
    fetchData();
  }, [title, page]);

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
          <main className="comics">
            <div className="container">
              <h1>Comics Marvel</h1>
              <section className="search">
                <input
                  type="text"
                  value={title}
                  onChange={(event) => {
                    setTitle(event.target.value);
                  }}
                  placeholder="Rechercher un comics"
                  className="search-input"
                />
                <FaSearch className="search-icon" />
              </section>
              <section className="comics-details">
                {data.results.map((element, index) => {
                  const isHeroFavorite = favorite.some(
                    (fav) => fav._id === element._id,
                  );
                  return (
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
                          alt="image du comics'"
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
                  );
                })}
              </section>
              <div className="pages">
                {pagination(data.count).map((pageNumber, index) => {
                  return (
                    pageNumber <= 20 && (
                      <button
                        key={index}
                        onClick={() => {
                          setPage(pageNumber);
                          window.scrollTo({ top: 0 });
                        }}
                      >
                        {pageNumber}
                      </button>
                    )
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

export default Comics;
