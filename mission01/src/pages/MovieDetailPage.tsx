import { useParams, Link } from "react-router-dom";

function MovieDetailPage() {
  const { movieId } = useParams<{ movieId: string }>();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-xl font-bold">영화 상세페이지</h1>
      <p className="text-gray-600">movieId: {movieId}</p>
      <Link to="/" className="text-blue-600 underline">
        ← 검색으로 돌아가기
      </Link>
    </div>
  );
}

export default MovieDetailPage;