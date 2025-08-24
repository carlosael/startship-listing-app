import ship1 from '../assets/ship1.png';
import ship2 from '../assets/ship2.png';
import ship3 from '../assets/ship3.png';
import ship4 from '../assets/ship4.jpg';
import ship5 from '../assets/ship5.jpg';
import ship6 from '../assets/ship6.jpg';
import ship7 from '../assets/ship7.png';
import ship8 from '../assets/ship8.jpg';

const shipImages = [ship1, ship2, ship3, ship4, ship5, ship6, ship7, ship8];

export function generateStarshipImage(starshipUrl) {
  const matches = starshipUrl.match(/\/starships\/(\d+)\//);
  const starshipId = matches ? parseInt(matches[1]) : 1;
  const imageIndex = (starshipId - 1) % shipImages.length;

  return shipImages[imageIndex];
}
