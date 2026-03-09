import { useState } from "react";
import { UserCard } from "./components/UserCard";
import { useUsers } from "./hooks/useUsers";
import { useDebounce } from "./hooks/useDebounce";
import { Spinner } from "./components/Spinner";

const USER_LIMIT = 12;

function App() {
  const [query, setQuery] = useState("");
  const [skip, setSkip] = useState(0);
  const debouncedQuery = useDebounce(query, 400);
  const { data, loading, error } = useUsers(debouncedQuery, skip, USER_LIMIT);
  const hasMore = skip + USER_LIMIT < (data?.total ?? 0);
  const currentPage = Math.floor(skip / USER_LIMIT) + 1;
  const totalPages = Math.ceil((data?.total ?? 0) / USER_LIMIT);

  const handlePrevious = () => setSkip((prev) => prev - USER_LIMIT);
  const handleNext = () => setSkip((prev) => prev + USER_LIMIT);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setSkip(0);
  };

  if (loading && !data) {
    return <Spinner />;
  }

  return (
    <div className="max-w-7xl mt-5 p-2 mx-auto flex flex-col gap-3 md:min-h-[85vh] lg:min-h-[97vh]">
      <input
        type="text"
        placeholder="Search"
        value={query}
        onChange={handleSearch}
        className="border border-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 rounded-md p-2 w-full"
      />
      {error && <div className="text-red-500 text-center">{error}</div>}
      <div className="flex-1 overflow-y-auto mt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {data?.users?.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
      <div className="flex gap-4 justify-center items-center h-full mt-2">
        <button
          disabled={skip === 0}
          className="bg-blue-500 w-full max-w-xs text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handlePrevious}
        >
          Previous
        </button>
        <p className="text-center text-nowrap">{`${currentPage} of ${totalPages}`}</p>
        <button
          className="bg-blue-500 w-full max-w-xs text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleNext}
          disabled={!hasMore}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
