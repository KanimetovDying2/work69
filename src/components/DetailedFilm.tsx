import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { useEffect } from "react";
import { fetchOneFilm } from "../store/showSlice";

const DetailedFilm = () => {
  const { id } = useParams();

  const dispatch = useAppDispatch();
  const show = useAppSelector((state) => state.films.currentShow);

  useEffect(() => {
    if (id) dispatch(fetchOneFilm(id));
  }, [dispatch, id]);

  return (
    <div>
      {show ? (
        <div>
          <h2>{show.name}</h2>
          <div
            dangerouslySetInnerHTML={{
              __html: show.summary || "This film doesn't have any summary!",
            }}
          />
          {show.image?.medium && (
            <img src={show.image.medium} alt={show.name} />
          )}
        </div>
      ) : (
        <p>There is no film!</p>
      )}
    </div>
  );
};

export default DetailedFilm;
