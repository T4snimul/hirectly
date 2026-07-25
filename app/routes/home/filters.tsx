import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Filters() {
  const [openDropdown, setOpenDropdown] = useState<
    "jobType" | "experience" | "salary" | "skills" | null
  >(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (
    dropdown: "jobType" | "experience" | "salary" | "skills",
  ) => {
    setOpenDropdown((current) => (current === dropdown ? null : dropdown));
  };

  return (
    <div
      ref={filtersRef}
      className="flex flex-wrap items-center gap-2 pt-2 border-[hsl(var(--color-border))] border-t border-border"
    >
      <span className="text-sm font-medium text-muted-foreground mr-2">
        Filters:
      </span>

      <div
        className={`dropdown ${openDropdown === "jobType" ? "dropdown-open" : ""}`}
      >
        <button
          type="button"
          onClick={() => toggleDropdown("jobType")}
          className="btn btn-outline text-xs h-8 px-3 flex items-center"
        >
          Job Type
          <ChevronDown className="ml-2 h-3 w-3" />
        </button>
        {openDropdown === "jobType" && (
          <div className="dropdown-content card p-2">
            <div className="space-y-1">
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Full-time</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Part-time</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Contract</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Internship</span>
              </label>
            </div>
          </div>
        )}
      </div>

      <div
        className={`dropdown ${openDropdown === "experience" ? "dropdown-open" : ""}`}
      >
        <button
          type="button"
          onClick={() => toggleDropdown("experience")}
          className="btn btn-outline text-xs h-8 px-3 flex items-center"
        >
          Experience Level
          <ChevronDown className="ml-2 h-3 w-3" />
        </button>
        {openDropdown === "experience" && (
          <div className="dropdown-content card p-2">
            <div className="space-y-1">
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Entry Level</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Mid Level</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Senior Level</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Lead/Principal</span>
              </label>
            </div>
          </div>
        )}
      </div>

      <div
        className={`dropdown ${openDropdown === "salary" ? "dropdown-open" : ""}`}
      >
        <button
          type="button"
          onClick={() => toggleDropdown("salary")}
          className="btn btn-outline text-xs h-8 px-3 flex items-center"
        >
          Salary Range
          <ChevronDown className="ml-2 h-3 w-3" />
        </button>
        {openDropdown === "salary" && (
          <div className="dropdown-content card p-2">
            <div className="space-y-1">
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">$0 - $50k</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">$50k - $100k</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">$100k - $150k</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">$150k+</span>
              </label>
            </div>
          </div>
        )}
      </div>

      <div
        className={`dropdown ${openDropdown === "skills" ? "dropdown-open" : ""}`}
      >
        <button
          type="button"
          onClick={() => toggleDropdown("skills")}
          className="btn btn-outline text-xs h-8 px-3 flex items-center"
        >
          Skills
          <ChevronDown className="ml-2 h-3 w-3" />
        </button>
        {openDropdown === "skills" && (
          <div className="dropdown-content card p-2">
            <div className="space-y-1">
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">React</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Node.js</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">Python</span>
              </label>
              <label className="flex items-center gap-2 p-2 hover:bg-accent rounded cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                <span className="text-sm">TypeScript</span>
              </label>
            </div>
          </div>
        )}
      </div>

      <button className="btn btn-ghost text-xs h-8 px-3 text-muted-foreground hover:text-foreground">
        Clear All
      </button>
    </div>
  );
}
