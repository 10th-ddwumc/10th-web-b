import { useState, FormEvent } from "react";
import type { SearchParams } from "../types/movie";

const LANGUAGE_OPTIONS = [
  { label: "한국어", value: "ko-KR" },
  { label: "영어", value: "en-US" },
  { label: "일본어", value: "ja-JP" },
];

interface SearchBarProps {
  onSearch: (params: SearchParams) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [title, setTitle] = useState("");
  const [includeAdult, setIncludeAdult] = useState(false);
  const [language, setLanguage] = useState("ko-KR");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch({ query: title, includeAdult, language });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto p-4 bg-white rounded-xl shadow space-y-4"
    >
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1">🎬 영화 제목</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="영화 제목을 입력하세요"
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1">⚙️ 옵션</label>
          <label className="flex items-center gap-2 px-3 py-2 border rounded-lg h-[42px]">
            <input
              type="checkbox"
              checked={includeAdult}
              onChange={(e) => setIncludeAdult(e.target.checked)}
            />
            성인 콘텐츠 표시
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">🌐 언어</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full border rounded-lg px-3 py-2"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
      >
        🔍 검색하기
      </button>
    </form>
  );
}

export default SearchBar;
