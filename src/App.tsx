import { useState } from 'react';
import Navbar, { type Page } from './components/Navbar';
import { FavoriteProvider } from './context/favoritesContext'
import Favorites from './pages/Favorites';
import Home from './pages/Home';

function App() {

  const [page, setPage] = useState<Page>("home");

  let body = <Home />
  if (page === "favorites") {
    body = <Favorites />
  }

  return (
      <FavoriteProvider>
        <Navbar page={page} onPageChange={setPage} />
        {body}
      </FavoriteProvider>
  )
}

export default App;
