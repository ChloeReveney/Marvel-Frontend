import axios from "axios";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useParams } from "react-router-dom";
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

  return (
    <>
      {isLoading ? (
        <p>Chargement en cours...</p>
      ) : (
        <>
          <main className="character-comics">
            <div className="container">
              {data.comics.map((element, index) => {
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
                        alt="image du héros"
                      />
                    ) : (
                      <img src={comics} alt="image d'un comics" />
                    )}
                    <div className="article-text">
                      <button
                        onClick={() => {
                          setFavorite(favorite);
                          Cookies.set("favorite", element._id, {
                            expires: 14,
                          });
                          // console.log(favorite);
                        }}
                        className="heart"
                      >
                        Ajouter à mes favoris <FaHeart />
                      </button>
                      <h2>{element.title}</h2>
                      {element.description && <p>{element.description}</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </main>
        </>
      )}
    </>
  );
};

export default CharactersComics;
