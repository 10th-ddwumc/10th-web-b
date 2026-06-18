// src/components/SearchForm.tsx
import { memo } from "react";
import type { FormEvent } from "react";
import type { LanguageType } from "../types/movie";

type SearchFormProps = {
  query: string;
  includeAdult: boolean;
  language: LanguageType;
  onQueryChange: (value: string) => void;
  onIncludeAdultChange: (value: boolean) => void;
  onLanguageChange: (value: LanguageType) => void;
  onSubmit: () => void;
};

const SearchForm = ({
  query,
  includeAdult,
  language,
  onQueryChange,
  onIncludeAdultChange,
  onLanguageChange,
  onSubmit,
}: SearchFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-20 mb-12 w-[92%] max-w-6xl rounded-2xl bg-white p-7 shadow-xl"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <label className="flex flex-col gap-3">
          <span className="text-center font-bold text-gray-700">
            🎬 영화 제목
          </span>
          <input
            type="text"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="영화 제목을 입력하세요"
            className="h-12 rounded-md border border-gray-300 px-4 text-base outline-none focus:border-blue-500"
          />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-center font-bold text-gray-700">⚙️ 옵션</span>
          <div className="flex h-12 items-center gap-3 rounded-md border border-gray-300 px-4">
            <input
              type="checkbox"
              checked={includeAdult}
              onChange={(event) =>
                onIncludeAdultChange(event.target.checked)
              }
              className="h-5 w-5"
            />
            <span className="text-gray-700">성인 콘텐츠 표시</span>
          </div>
        </label>
      </div>

      <label className="mt-7 flex flex-col gap-3">
        <span className="text-center font-bold text-gray-700">🌐 언어</span>
        <select
          value={language}
          onChange={(event) =>
            onLanguageChange(event.target.value as LanguageType)
          }
          className="h-12 rounded-md border border-gray-300 px-4 text-base outline-none focus:border-blue-500"
        >
          <option value="ko-KR">한국어</option>
          <option value="en-US">영어</option>
          <option value="ja-JP">일본어</option>
        </select>
      </label>

      <button
        type="submit"
        className="mt-8 h-14 w-full rounded-lg bg-blue-500 text-xl font-bold text-white hover:bg-blue-600"
      >
        🔍 검색하기
      </button>
    </form>
  );
};

export default memo(SearchForm);