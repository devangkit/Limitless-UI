import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ReportProvider } from './contexts/ReportContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Layout from './components/Layout'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import Report from './components/Report'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'dashboard',
        element: <Dashboard />
      },
      {
        path: 'report/:reportId',
        element: <Report />
      }
    ]
  }
])

const App = () => {
  return (
    <ThemeProvider>
      <ReportProvider>
        <RouterProvider router={router} />
      </ReportProvider>
    </ThemeProvider>
  )
}

export default App