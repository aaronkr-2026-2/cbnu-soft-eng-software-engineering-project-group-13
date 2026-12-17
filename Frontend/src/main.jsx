import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
        <footer className="footer footer-center p-4 bg-base-100 text-base-content/70 border-t border-base-300 text-xs">
            <aside>
                <p>
                    © 2026 Nabiur Siddique · Released under the{' '}
                    <a
                        href="https://github.com/aaronkr-2026-2/cbnu-soft-eng-software-engineering-project-group-13/blob/main/LICENSE"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link link-hover font-medium"
                    >
                        MIT License
                    </a>
                </p>
            </aside>
        </footer>
    </StrictMode>
);
