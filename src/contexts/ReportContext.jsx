import React, { createContext, useContext, useState, useEffect } from 'react'
import { apiService } from '../services/api'
import { indexedDBService } from '../services/indexedDB'

const ReportContext = createContext()

export const useReports = () => {
  const context = useContext(ReportContext)
  if (!context) {
    throw new Error('useReports must be used within a ReportProvider')
  }
  return context
}

export const ReportProvider = ({ children }) => {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Initialize IndexedDB and load reports on mount
  useEffect(() => {
    const initializeDB = async () => {
      try {
        await indexedDBService.init()
        await loadReports()
      } catch (err) {
        console.error('Failed to initialize IndexedDB:', err)
        setError('Failed to initialize database')
      }
    }
    initializeDB()
  }, [])

  const loadReports = async () => {
    try {
      const savedReports = await indexedDBService.getAllReports()
      setReports(savedReports)
    } catch (err) {
      console.error('Failed to load reports:', err)
      setError('Failed to load reports')
    }
  }

  const generateReport = async (userInput) => {
    setLoading(true)
    setError(null)

    try {
      // Call the API to generate report
      const response = await apiService.generateReport(userInput)
      
      // Save to IndexedDB
      const savedReport = await indexedDBService.saveReport(response)
      
      // Update local state
      setReports(prevReports => [savedReport, ...prevReports])
      
      return savedReport
    } catch (err) {
      console.error('Failed to generate report:', err)
      setError(err.message || 'Failed to generate report')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const getReport = async (url) => {
    try {
      return await indexedDBService.getReport(url)
    } catch (err) {
      console.error('Failed to get report:', err)
      setError('Failed to get report')
      return null
    }
  }

  const deleteReport = async (url) => {
    try {
      await indexedDBService.deleteReport(url)
      setReports(prevReports => prevReports.filter(report => report.id !== url))
    } catch (err) {
      console.error('Failed to delete report:', err)
      setError('Failed to delete report')
    }
  }

  const updateReport = async (updatedReport) => {
    try {
      await indexedDBService.saveReport(updatedReport)
      setReports(prevReports => 
        prevReports.map(report => 
          report.id === updatedReport.id ? updatedReport : report
        )
      )
    } catch (err) {
      console.error('Failed to update report:', err)
      setError('Failed to update report')
      throw err
    }
  }

  const clearAllReports = async () => {
    try {
      await indexedDBService.clearAllReports()
      setReports([])
    } catch (err) {
      console.error('Failed to clear reports:', err)
      setError('Failed to clear reports')
    }
  }

  const value = {
    reports,
    loading,
    error,
    generateReport,
    getReport,
    updateReport,
    deleteReport,
    clearAllReports,
    loadReports
  }

  return (
    <ReportContext.Provider value={value}>
      {children}
    </ReportContext.Provider>
  )
}
