import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDetailMovie } from "./slice";

export default function DetailMovie() {
  const params = useParams();
  const { id } = params;
  const dispatch = useDispatch();
  const state = useSelector((state) => state.detailMovieReducer);
  const { detail, schedule } = state.data || {};

  useEffect(() => {
    dispatch(fetchDetailMovie(id));
  }, [id]);

  if (state.loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Detail Movie - {detail?.tenPhim}</h1>
    </div>
  );
}
