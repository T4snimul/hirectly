import Filters from "./filters";
import SearchBar from "./search-bar";

export default function Search() {
  return (
    <section className="mb-8">
      <div className="card p-6">
        <div className="space-y-4">
          <SearchBar />
          <Filters />
        </div>
      </div>
    </section>
  );
}
