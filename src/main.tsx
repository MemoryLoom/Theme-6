import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { wedding } from './config/weddingData';
import { LenisProvider } from './hooks/useLenis';
import '@fontsource/cormorant-garamond/latin-300.css';
import '@fontsource/cormorant-garamond/latin-300-italic.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/jost/latin-300.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-500.css';
import '@fontsource/noto-serif-malayalam/malayalam-400.css';
import './styles/global.css';

// Preload the opening photograph so the first frame is never empty.
const hero = wedding.photos.intro;
const link = document.createElement('link');
link.rel = 'preload';
link.as = 'image';
link.setAttribute('imagesrcset', hero.srcSet);
link.setAttribute('imagesizes', '100vw');
link.href = hero.src;
document.head.appendChild(link);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LenisProvider>
      <App />
    </LenisProvider>
  </StrictMode>,
);
