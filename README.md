# Starship Listing WebApp

A React-based web application for browsing and favoriting Star Wars starships using the SWAPI (Star Wars API).

## Features

- **Browse Starships**: View paginated list of starships from the Star Wars universe
- **Search**: Search starships by name or model
- **Favorites**: Add/remove starships to/from your personal favorites list
- **Notes**: Add personal notes to your favorite starships
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Theme**: Modern dark UI matching the provided design

## Tech Stack

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **Vanilla CSS** - Styling (no frameworks like Tailwind)
- **SWAPI** - Star Wars API for data

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── api/
│   └── starships.js          # SWAPI integration
├── components/
│   ├── Navigation.jsx        # Desktop & mobile navigation
│   ├── StarshipCard.jsx      # Individual starship display
│   ├── SearchBar.jsx         # Search functionality
│   └── Pagination.jsx        # Page navigation
├── pages/
│   ├── StarshipList.jsx      # Main starships listing page
│   └── Favorites.jsx         # Favorites page with notes
├── utils/
│   └── favorites.js          # LocalStorage management
├── App.jsx                   # Main app component with routing
├── App.css                   # Main styles
└── main.jsx                  # App entry point
```
