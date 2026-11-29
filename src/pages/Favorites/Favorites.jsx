import heroes from "../../assets/marvel_hero.webp";
import comics from "../../assets/marvel-comics.jpg";
import "./favorites.css";

const Favorites = ({ favorite }) => {
  return (
    <>
      <main className="fav">
        <div className="container">
          <h1>Mes Favoris</h1>
          <section>
            {favorite.map((element, index) => {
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
                      alt="image du héros ou du comics"
                    />
                  ) : (
                    (element.name && <img src={heroes} alt="logo marvel" />) ||
                    (element.title && <img src={comics} alt="logo marvel" />)
                  )}
                  <div className="article-text">
                    {(element.name && <h2>{element.name}</h2>) ||
                      (element.title && <h2>{element.title}</h2>)}
                    {element.description && (
                      <p>{element.description.slice(0, 300) + "..."}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      </main>
    </>
  );
};

export default Favorites;
