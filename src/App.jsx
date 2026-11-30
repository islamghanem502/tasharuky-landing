import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Auth from './pages/Auth/Auth'
import CampaignsPage from './pages/Campaigns/CampaignsPage'
import Home from './pages/Home'

// The first design of this landing page, kept as its own built site in /public/old (from the
// archive/creative-design branch). The host serves it at /old directly; this only catches the cases
// where the app gets there first (in development, or a link inside the app).
function OldDesign() {
  window.location.replace('/old/index.html')
  return null
}

// Pages and their addresses.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<CampaignsPage />} />
        <Route path="/campaigns" element={<Navigate to="/projects" replace />} />
        <Route path="/old/*" element={<OldDesign />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
