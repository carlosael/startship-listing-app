import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation, { MobileNavigation } from './components/Navigation';
import StarshipList from './pages/StarshipList';
import Favorites from './pages/Favorites';
import './App.css';

function App() {
  return (
    <div className='app'>
      <Navigation />

      <main className='main-content'>
        <Routes>
          <Route path='/' element={<StarshipList />} />
          <Route path='/starships' element={<StarshipList />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </main>

      <MobileNavigation />
    </div>
  );
}

export default App;
