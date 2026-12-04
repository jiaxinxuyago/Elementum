import { createRoot } from 'react-dom/client';
import './styles/global.css';
import './styles/motion.css';
import App from './App.jsx';
import { IS_DEV_TOOLS } from './devtools.js';
import { initMonitoring } from './infra/monitoring.js';

initMonitoring();

// The live build hides the "draft" tags on units still being written (owner
// 2026-10-21: the sections go live with their drafts); the dev site keeps them.
if (!IS_DEV_TOOLS && typeof document !== 'undefined') document.documentElement.classList.add('is-live');

createRoot(document.getElementById('root')).render(<App />);
