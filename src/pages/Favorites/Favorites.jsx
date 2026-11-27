import axios from "axios";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import "./favorites.css";

const Favorites = ({ favorite }) => {
  return (
    <>
      <main className="fav">
        <div className="container">
          <h1>
            Mes Favoris
            {console.log(favorite)}
          </h1>
        </div>
      </main>
    </>
  );
};

export default Favorites;
