import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import './styles.css'
import './portrait.css'
import './cosmic.css'
import './studio.css'
import './lab-dashboard.css'
import './network-hero.css'
import './animated-typography.css'
import './cinematic-intro.css'
import './recruiter.css'
import './tailwind.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="user">
    <React.StrictMode><App /></React.StrictMode>
  </MotionConfig>
)