const BASE_URL = 'https://swapi.py4e.com/api/starships';

export async function fetchStarships(page = 1) {
  try {
    const url = page === 1 ? `${BASE_URL}/` : `${BASE_URL}/?page=${page}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch starships');
    }

    const data = await response.json();

    return {
      starships: data.results,
      next: data.next,
      previous: data.previous,
      count: data.count,
    };
  } catch (error) {
    console.error('Error fetching starships:', error);
    throw error;
  }
}

export async function searchStarships(query) {
  try {
    const response = await fetch(
      `${BASE_URL}/?search=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error('Failed to search starships');
    }

    const data = await response.json();

    return {
      starships: data.results,
      next: data.next,
      previous: data.previous,
      count: data.count,
    };
  } catch (error) {
    console.error('Error searching starships:', error);
    throw error;
  }
}
