import React, { useEffect, useState } from "react";
import PixawayContext from "./PixawayContext";
const PixaWayState = (props) => {
  const apiKey = "53283597-b230ce672b8a8ea660de75b1f";
  const [imageData, setImageData] = useState([]);
  const [query, setQuery] = useState('wallpaper')
  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch(
        `https://pixabay.com/api/?key=${apiKey}&q=${query}&image_type=photo&pretty=true&per_page=100`
      );
      const data = await api.json();
      console.log(data.hits);
      setImageData(data.hits);
    };
    fetchData();
  }, [query]);

  const fetchImageByCategory= async (cat)=>{
    const api = await fetch(
      `https://pixabay.com/api/?key=${apiKey}&category=${cat}&image_type=photo&pretty=true&per_page=100`
    );
    const data = await api.json();
    console.log(data.hits);
    setImageData(data.hits);

  }

  return (
    <PixawayContext.Provider value={{imageData,fetchImageByCategory,setQuery}}>
      {props.children}
    </PixawayContext.Provider>
  );
};

export default PixaWayState;
