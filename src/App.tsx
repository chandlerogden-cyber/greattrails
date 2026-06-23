import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { BottomNav } from './components/layout/BottomNav'
import Home from './pages/Home'
import Golf from './pages/Golf'
import Scores from './pages/Scores'
import Explore from './pages/Explore'
import Profile from './pages/Profile'
import Auth from './pages/Auth'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-dvh">
          <Routes>
            {/* Auth page — full screen, no bottom nav */}
            <Route path="/auth" element={<Auth />} />

            {/* Main app shell with bottom nav */}
            <Route
              path="/*"
              element={
                <>
                  <Routes>
                    <Route path="/"         element={<Home />} />
                    <Route path="/golf/*"    element={<Golf />} />
                    <Route path="/scores/*"  element={<Scores />} />
                    <Route path="/explore/*" element={<Explore />} />
                    <Route path="/profile"   element={<Profile />} />
                  </Routes>
                  <BottomNav />
                </>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
