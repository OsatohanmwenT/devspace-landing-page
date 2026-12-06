import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import HeroV6 from './components/hero-v6/hero-v6.tsx';
import StickerPreview from './components/stickers/paths/lazy-preview.tsx';
import './index.css';

// Prototype switches: /?hero=v6 shows the v6 hero on its own; /?stickers=paths shows the path
// sticker review sheet; everything else is the live page.
const params = new URLSearchParams(window.location.search);
const showHeroV6 = params.get('hero') === 'v6';
const showStickers = params.get('stickers') === 'paths';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {showStickers ? <StickerPreview /> : showHeroV6 ? <HeroV6 /> : <App />}
  </StrictMode>,
)
