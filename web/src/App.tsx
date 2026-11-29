import { useState } from 'react';
import { Header } from './components/Header';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-slate-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
    </div>
  );
}

export default App;