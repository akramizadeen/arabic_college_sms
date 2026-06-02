import { useState } from 'react';
import './App.css'
import Button from './components/Button';
import DashboardLayout from './pages/layouts/DashboardLayout';
import Header from './pages/layouts/Header';
import SideMenu from './pages/layouts/SideMenu';
import DashboardPage from './pages/dashboard/DashboardPage';

function App() {

  const [sideMenuCollapsed, setSideMenuCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500'>
      <div className='flex h-screen overflow-hidden'>
        <SideMenu
          collapsed={sideMenuCollapsed}
          onToggle={() => setSideMenuCollapsed(!sideMenuCollapsed)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
        <div className='flex-1 flex flex-col overflow-hidden'>
          <Header sideMenuCollapsed={sideMenuCollapsed} onToggleSideMenu={() => setSideMenuCollapsed(!sideMenuCollapsed)} />

          <main className='flex-1 overflow-y-auto bg-transparent'>
            <div className='p-6 space-y-6'>
              {currentPage === 'dashboard' && (<DashboardPage />)}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App
