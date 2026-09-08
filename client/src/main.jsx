import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const root = document.getElementById('root')
const initialData = window.__INITIAL_DATA__ || {}

// Keep the server-rendered HTML in the response for crawlers, then mount the
// normal client application without requiring a byte-for-byte hydration match.
// This avoids blank pages when browser-only layout code differs from SSR.
createRoot(root).render(<App initialData={initialData} />)
