import { createRoot } from 'react-dom/client';
import App from './app/App';
import './styles/site.css';
import './styles/flow.css';

createRoot(document.getElementById('root')!).render(<App />);
