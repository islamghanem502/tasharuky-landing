import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Auth from './pages/Auth/Auth'
import CampaignsPage from './pages/Campaigns/CampaignsPage'
import Home from './pages/Home'

// Pages and their addresses.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campaigns" element={<CampaignsPage />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
