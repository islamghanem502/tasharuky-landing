import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { home } from '@/data/home'
import { site } from '@/data/site'
import HomePage from '@/pages/home/HomePage'

// Routes. The only place that reads data; pages get it as props.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage site={site} content={home} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
