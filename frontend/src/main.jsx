import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'  // ← must be here

createRoot(document.getElementById('root')).render(<App />)