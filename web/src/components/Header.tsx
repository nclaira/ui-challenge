interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  return (
    <header className="bg-[#0B192C] px-4 pt-6 pb-5 text-white">
      <div className="mx-auto max-w-4xl">
        {/* Brand lockup */}
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B] text-lg font-bold text-[#0B192C]"
          >
            M
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight text-white">
              Mbaza Ubutabera
            </h1>
            <p className="text-xs text-slate-300">Legal topics</p>
          </div>
        </div>

        {/* Search input */}
        <div className="relative mt-4">
          <label htmlFor="topic-search" className="sr-only">
            Search legal topics
          </label>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            id="topic-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search topics, e.g. dismissal"
            className="w-full rounded-lg bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-amber-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded px-1.5 py-0.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </header>
  );
}