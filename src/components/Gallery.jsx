import React, {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";
import { favouritesReducer } from "../reducers/favouritesReducer";

const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState("");
  const initialFavourites =
    JSON.parse(localStorage.getItem("favourites")) || [];

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    initialFavourites,
  );

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const toggleFavourite = (id) => {
    dispatch({
      type: "TOGGLE_FAVOURITE",
      payload: id,
    });
  };

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [photos, searchTerm]);

  if (loading)
    return (
      <>
        <div className="w-full h-screen flex items-center justify-center">
          <p className="text-2xl font-bold text-gray-400">Loading...</p>
        </div>
      </>
    );
  if (error) return <p>Error fetching photos</p>;

  return (
    <>
      <div className="w-full h-15 flex justify-between p-2 items-center">
        <h1 className="text-2xl font-bold">Photo Gallery</h1>

        <input
          className="w-80 h-10 border rounded px-2"
          type="text"
          placeholder="Search by author..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            toggleFavourite={toggleFavourite}
            isFavourite={favourites.includes(photo.id)}
          />
        ))}
      </div>
    </>
  );
};

export default Gallery;
