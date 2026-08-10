import LandingPage from './Pages/LandingPage';
import RegisterPage from './Pages/RegisterPage';
import Dashboard from './Pages/DashboardPage';

import { createHashRouter, Outlet, RouterProvider } from 'react-router-dom';

function App() {
  const router = createHashRouter([
    {
      children: [
        { element: <LandingPage />, path: '/' },
        { element: <RegisterPage />, path: '/register' },
        { element: <Dashboard />, path: '/dashboard/:userID' },
      ],
      element: (
        <div className="app-shell">
          <main>
            <Outlet />
          </main>
        </div>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
