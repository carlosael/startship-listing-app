const FAVORITES_KEY = 'starship-favorites';
const NOTES_KEY = 'starship-notes';

export function getFavorites() {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
}

export function addToFavorites(starship) {
  try {
    const favorites = getFavorites();
    const isAlreadyFavorite = favorites.some((fav) => fav.url === starship.url);

    if (!isAlreadyFavorite) {
      const updatedFavorites = [...favorites, starship];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      return updatedFavorites;
    }

    return favorites;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return getFavorites();
  }
}

export function removeFromFavorites(starshipUrl) {
  try {
    const favorites = getFavorites();
    const updatedFavorites = favorites.filter((fav) => fav.url !== starshipUrl);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));

    removeNotes(starshipUrl);

    return updatedFavorites;
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return getFavorites();
  }
}

export function isFavorite(starshipUrl) {
  const favorites = getFavorites();
  return favorites.some((fav) => fav.url === starshipUrl);
}

export function getNotes(starshipUrl) {
  try {
    const notes = localStorage.getItem(NOTES_KEY);
    const allNotes = notes ? JSON.parse(notes) : {};
    return allNotes[starshipUrl] || '';
  } catch (error) {
    console.error('Error getting notes:', error);
    return '';
  }
}

export function saveNotes(starshipUrl, noteText) {
  try {
    const notes = localStorage.getItem(NOTES_KEY);
    const allNotes = notes ? JSON.parse(notes) : {};

    if (noteText.trim()) {
      allNotes[starshipUrl] = noteText;
    } else {
      delete allNotes[starshipUrl];
    }

    localStorage.setItem(NOTES_KEY, JSON.stringify(allNotes));
  } catch (error) {
    console.error('Error saving notes:', error);
  }
}

export function removeNotes(starshipUrl) {
  try {
    const notes = localStorage.getItem(NOTES_KEY);
    const allNotes = notes ? JSON.parse(notes) : {};
    delete allNotes[starshipUrl];
    localStorage.setItem(NOTES_KEY, JSON.stringify(allNotes));
  } catch (error) {
    console.error('Error removing notes:', error);
  }
}
