import { useEffect, useState, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchFilms } from "../store/showSlice";
import { Link } from "react-router-dom";
import { useDebounce } from "../hooks/hooks";

const FormFilm = () => {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [userQuery, setUserQuery] = useState("");
  const dispatch = useAppDispatch();

  const films = useAppSelector((state) => state.films.items);
  const debouncedSearch = useDebounce(userQuery, 500);

  useEffect(() => {
    const handleClickUser = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickUser);
    return () => {
      document.removeEventListener("mousedown", handleClickUser);
    };
  }, []);

  useEffect(() => {
    if (debouncedSearch.trim().length >= 3) {
      dispatch(fetchFilms(debouncedSearch));
    }
  }, [dispatch, debouncedSearch]);

  return (
    <form className="max-w-md p-4">
      <label className="block font-medium text-gray-700">
        Choose your film:
        <div ref={containerRef} className="relative mt-1">
          <input
            type="text"
            value={userQuery}
            onChange={(e) => {
              setUserQuery(e.target.value);
            }}
            onFocus={() => setIsFocused(true)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          {isFocused &&
            films.length > 0 &&
            debouncedSearch.trim().length >= 3 && (
              <ul className="absolute left-0 top-full z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg">
                {films.map((film) => (
                  <li
                    key={film.id}
                    className="border-b border-gray-50 last:border-b-0 hover:bg-gray-100"
                  >
                    <Link
                      to={`/shows/${film.id}`}
                      className="block px-4 py-2 text-gray-700"
                      onClick={() => setIsFocused(false)}
                    >
                      {film.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
        </div>
      </label>
    </form>
  );
};

export default FormFilm;
