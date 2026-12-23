// Her starter appen. React tegner <App /> ind i <div id="root"> i index.html.
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { language } from './texts';
import '@fontsource-variable/figtree';
import './style.css';

document.documentElement.lang = language;
createRoot(document.getElementById('root')!).render(<App />);
