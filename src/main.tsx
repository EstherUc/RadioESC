import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/styles.css'
import App from './App.tsx'
import { AudioPlayerProvider } from './context/AudioPlayerContext'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AudioPlayerProvider>
            <App />
        </AudioPlayerProvider>
    </StrictMode>,
)
