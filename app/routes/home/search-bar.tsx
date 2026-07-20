import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1 ring ring-transparent focus-within:ring-primary rounded-md place-content-center transition-all">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search jobs by title, skill..."
            className="input pl-10 w-full outline-none border-none"
          />
        </div>
      </div>

      <button className="btn btn-primary flex gap-2">
        <Search className="h-4 w-4 mr-2" />
        Search Jobs
      </button>
    </div>
  );
}
