import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ResultsHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-semibold">Available Jobs</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Showing 1,247 results
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Sort by:</span>
        <div
          ref={dropdownRef}
          className={`dropdown${isOpen ? " dropdown-open" : ""}`}
        >
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="btn btn-outline text-sm h-9"
          >
            Most Recent
            <ChevronDown className="ml-2 h-3 w-3" />
          </button>
          {isOpen && (
            <div className="dropdown-content card p-2">
              <button className="w-full text-left text-sm p-2 hover:bg-accent rounded">
                Most Recent
              </button>
              <button className="w-full text-left text-sm p-2 hover:bg-accent rounded">
                Salary (High to Low)
              </button>
              <button className="w-full text-left text-sm p-2 hover:bg-accent rounded">
                Salary (Low to High)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
