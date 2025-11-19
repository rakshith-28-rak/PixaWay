import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import PixaWayState from './context/PixaWayState.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
    <PixaWayState>

      <App />
    </PixaWayState>
);
