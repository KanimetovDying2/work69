import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchFilms } from "../store/showSlice";
import { Link } from "react-router-dom";
import { useDebounce } from "../hooks/hooks";

const FormFilm = () => {
  const [userQuery, setUserQuery] = useState("");
  const dispatch = useAppDispatch();

  const films = useAppSelector((state) => state.films.items);
  const debouncedSearch = useDebounce(userQuery, 500);

  useEffect(() => {
    if (debouncedSearch.trim().length >= 3) {
      dispatch(fetchFilms(debouncedSearch));
    }
  }, [dispatch, debouncedSearch]);

  return (
    <form>
      <label>
        Choose your film:
        <input
          type="text"
          value={userQuery}
          onChange={(e) => {
            setUserQuery(e.target.value);
          }}
        />
        <ul>
          {films.map((film) => (
            <li key={film.id}>
              <Link to={`/shows/${film.id}`}>{film.name}</Link>
            </li>
          ))}
        </ul>
      </label>
    </form>
  );
};

export default FormFilm;
