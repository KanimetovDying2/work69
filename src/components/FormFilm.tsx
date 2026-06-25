import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchFilms } from "../store/showSlice";

const FormFilm = () => {
  const [userQuery, setUserQuery] = useState("");
  const dispatch = useAppDispatch();

  const films = useAppSelector((state) => state.films.items);

  return (
    <form>
      <label>
        Choose your film:
        <input
          type="text"
          value={userQuery}
          onChange={(e) => {
            setUserQuery(e.target.value);
            dispatch(fetchFilms(e.target.value));
          }}
        />
        <ul>
          {films.map((film) => (
            <li key={film.id}>{film.name}</li>
          ))}
        </ul>
      </label>
    </form>
  );
};

export default FormFilm;
