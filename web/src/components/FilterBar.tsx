import type { Category } from '../data/mockTopics';

export type CategoryFilter = 'All' | Category;

const CATEGORIES: CategoryFilter[] = ['All', 'Labour', 'Land', 'Family', 'Business'];

interface FilterBarProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
}

export function FilterBar({ selectedCategory, onSelectCategory }: FilterBarProps) {
  return (
    <nav aria-label="Filter topics by category" className="w-full">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              aria-pressed={isActive}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-[#0B192C] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </nav>
  );
}