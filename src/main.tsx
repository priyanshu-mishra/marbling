import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'marbling';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="marbling">
    <h1 className="sr-only">Marbling</h1>
    <Room />
  </main>,
);
