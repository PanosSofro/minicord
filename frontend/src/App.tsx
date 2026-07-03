import { useEffect, useState } from 'react'
import LandingPage from './Pages/LandingPage'
import RegisterPage from './Pages/RegisterPage'
import Dashboard from './Pages/Dashboard'

import {
  createHashRouter,
  Link,
  Outlet,
  RouterProvider
} from 'react-router-dom'

function App() {
  
  const router = createHashRouter([
    {
      children: [
        { element: <LandingPage />, path: '/' },
        {element: <RegisterPage/>, path: '/register'},
        {element: <Dashboard/>, path: '/dashboard'}
      ],
      element: (
        <>
          <nav>
            <ul>
              <li>
                <Link to="/">Hem</Link>
              </li>
            </ul>
          </nav>
          <main>
            <Outlet />
          </main>
        </>
      )
    }
  ])

  return <RouterProvider router={router} />
}

export default App