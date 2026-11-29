import { useState } from 'react';
import { Header } from './components/Header';
import { FilterBar, type CategoryFilter } from './components/FilterBar';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  return (
    <div className="min-h-screen bg-slate-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="mx-auto max-w-4xl px-4 py-4">
        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </main>
    </div>
  );
}

export default App;