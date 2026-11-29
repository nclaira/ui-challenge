import { useMemo, useState } from 'react';
import { MOCK_TOPICS } from './data/mockTopics';
import { Header } from './components/Header';
import { FilterBar, type CategoryFilter } from './components/FilterBar';
import { TopicCard } from './components/TopicCard';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredTopics = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return MOCK_TOPICS.topics.filter((topic) => {
      const matchesCategory =
        selectedCategory === 'All' || topic.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.summary.toLowerCase().includes(normalizedQuery) ||
        topic.lawReference.toLowerCase().includes(normalizedQuery) ||
        topic.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="mx-auto max-w-4xl px-4 py-4">
        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <p className="mt-4 text-xs font-medium text-slate-500">
          {filteredTopics.length}{' '}
          {filteredTopics.length === 1 ? 'topic' : 'topics'}
        </p>

        {filteredTopics.length > 0 ? (
          <section
            aria-label="Legal topics"
            className="mt-2.5 flex flex-col gap-3"
          >
            {filteredTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </section>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
            <p className="text-sm font-medium text-slate-700">
              No matching legal topics found.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try another search keyword or switch categories.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-3 rounded-lg bg-[#0B192C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Reset filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;