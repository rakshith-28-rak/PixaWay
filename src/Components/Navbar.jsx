import React, { useContext } from "react";
import PixawayContext from "../context/PixawayContext";

const Navbar = () => {
  const { fetchImageByCategory , setQuery } = useContext(PixawayContext);
  return (
    <>
      <div className="container text-center">
        <img
          className="image"
          src="https://cdn-icons-png.freepik.com/512/3291/3291666.png"
          alt=""
        />
        <button
          onClick={() => fetchImageByCategory("nature")}
          type="button"
          className="button"
        >
          Nature
        </button>
        <button
          onClick={() => fetchImageByCategory("science")}
          type="button"
          className="button"
        >
          Science
        </button>
        <button
          onClick={() => fetchImageByCategory("health")}
          type="button"
          className="button"
        >
          Health
        </button>
        <button
          onClick={() => fetchImageByCategory("food")}
          type="button"
          className="button"
        >
          Food
        </button>
        <button
          onClick={() => fetchImageByCategory("travel")}
          type="button"
          className="button"
        >
          Travel
        </button>
        <button
          onClick={() => fetchImageByCategory("animals")}
          type="button"
          className="button"
        >
          Animals
        </button>
        <button
          onClick={() => fetchImageByCategory("music")}
          type="button"
          className="button"
        >
          Music
        </button>
        <button
          onClick={() => fetchImageByCategory("buildings")}
          type="button"
          className="button"
        >
          Buildings
        </button>
      </div>
      <div className="container text-center">
        <input onChange={(e)=>setQuery(e.target.value)} className="input" type="text" placeholder=" 🔎︎ Search here" />
      </div>
    </>
  );
};

export default Navbar;
