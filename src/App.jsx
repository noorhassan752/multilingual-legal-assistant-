import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { useSettings } from './lib/settings'
import Ask from './pages/Ask'
import Explain from './pages/Explain'
import { Guide, Guides } from './pages/Guides'
import Home from './pages/Home'
import { Help, Rights } from './pages/Rights'
import Settings from './pages/Settings'
import Situation from './pages/Situation'

function NotFound() {
  const { t } = useSettings()
  return (
    <div className="empty" style={{ marginTop: 40 }}>
      <h3>{t('notFound')}</h3>
      <div style={{ marginTop: 16 }}><Link className="btn btn-primary" to="/">{t('backHome')}</Link></div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/situation/:id" element={<Situation />} />
        <Route path="/rights" element={<Rights />} />
        <Route path="/help" element={<Help />} />
        <Route path="/ask" element={<Ask />} />
        <Route path="/explain" element={<Explain />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<Guide />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
