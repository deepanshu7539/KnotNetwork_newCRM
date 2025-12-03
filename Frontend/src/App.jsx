import './App.css'
import { useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import RoutePage from './RoutePage.jsx'

function App() {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';
  const isSuperAdminDashboard = location.pathname === '/super-admin-dashboard';

  return (
    <div className={`min-h-screen ${isDashboard || isSuperAdminDashboard ? 'bg-gray-50' : 'grid grid-rows-[auto,1fr,auto] bg-white text-slate-900'}`}>
      {!isDashboard && !isSuperAdminDashboard && <Header />}
      <main className={isDashboard || isSuperAdminDashboard ? '' : ''}>
        <RoutePage />
      </main>
      {!isDashboard && !isSuperAdminDashboard && <Footer />}
    </div>
  );
}

export default App
