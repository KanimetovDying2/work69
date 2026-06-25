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
    <div className="mx-auto max-w-4xl p-6">
      {show ? (
        <div className="overflow-hidden rounded-lg bg-white p-6 shadow-md md:flex md:gap-8">
          {show.image?.medium && (
            <div className="mx-auto mb-4 shrink-0 md:mb-0">
              <img
                src={show.image.medium}
                alt={show.name}
                className="h-auto w-full rounded-md object-cover shadow-sm md:w-64"
              />
            </div>
          )}
          <div>
            <h2 className="mb-4 text-3xl font-bold text-gray-800">
              {show.name}
            </h2>
            <div
              className="prose text-gray-600 [&>p]:mb-4"
              dangerouslySetInnerHTML={{
                __html: show.summary || "This film doesn't have any summary!",
              }}
            />
          </div>
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center rounded-lg bg-gray-50 shadow-inner">
          <p className="text-xl text-gray-400">There is no film!</p>
        </div>
      )}
    </div>
  );
};

export default DetailedFilm;
