import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'marbling';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="marbling">
    <h1 className="sr-only">Marbling: Drop ink on water, comb it, lift off a print.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/marbling">Code</a></nav>
    <Room />
  </main>,
);
