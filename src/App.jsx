import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Auth from './pages/Auth/Auth'
import Home from './pages/Home'
import ProjectsPage from './pages/Projects'

// The first design is a separate static build in /public/old.
// Vercel serves it at /old; this redirect covers dev and in-app links.
function OldDesign() {
  window.location.replace('/old/index.html')
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route path="/old/*" element={<OldDesign />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
