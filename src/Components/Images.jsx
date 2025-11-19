import React, { useCallback, useContext } from "react";
import PixawayContext from "../context/PixawayContext";

const Images = () => {
  const { imageData } = useContext(PixawayContext);
  return (
    <div className="container my-5">
      <div className="flex">
        {imageData.map((image) => (
          <div key={image.id}>
            <div className="item">
              <img src={image.largeImageURL} alt="images" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Images;
