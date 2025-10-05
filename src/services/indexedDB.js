const DB_NAME = 'LimitlessReportsDB'
const DB_VERSION = 1
const STORE_NAME = 'reports'

class IndexedDBService {
  constructor() {
    this.db = null
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION)

      request.onerror = () => {
        console.error('IndexedDB error:', request.error)
        reject(request.error)
      }

      request.onsuccess = () => {
        this.db = request.result
        console.log('IndexedDB initialized successfully')
        resolve(this.db)
      }

      request.onupgradeneeded = (event) => {
        const db = event.target.result
        
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' })
          store.createIndex('url', 'target_url', { unique: false })
          store.createIndex('createdAt', 'createdAt', { unique: false })
        }
      }
    })
  }

  async saveReport(reportData) {
    if (!this.db) {
      await this.init()
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      
      const report = {
        id: reportData.target_url, // Use URL as unique key
        ...reportData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      const request = store.put(report)

      request.onsuccess = () => {
        console.log('Report saved successfully:', report.id)
        resolve(report)
      }

      request.onerror = () => {
        console.error('Error saving report:', request.error)
        reject(request.error)
      }
    })
  }

  async getReport(url) {
    if (!this.db) {
      await this.init()
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.get(url)

      request.onsuccess = () => {
        resolve(request.result || null)
      }

      request.onerror = () => {
        console.error('Error getting report:', request.error)
        reject(request.error)
      }
    })
  }

  async getAllReports() {
    if (!this.db) {
      await this.init()
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.getAll()

      request.onsuccess = () => {
        // Sort by creation date, newest first
        const reports = request.result.sort((a, b) => 
          new Date(b.createdAt) - new Date(a.createdAt)
        )
        resolve(reports)
      }

      request.onerror = () => {
        console.error('Error getting all reports:', request.error)
        reject(request.error)
      }
    })
  }

  async deleteReport(url) {
    if (!this.db) {
      await this.init()
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.delete(url)

      request.onsuccess = () => {
        console.log('Report deleted successfully:', url)
        resolve(true)
      }

      request.onerror = () => {
        console.error('Error deleting report:', request.error)
        reject(request.error)
      }
    })
  }

  async clearAllReports() {
    if (!this.db) {
      await this.init()
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.clear()

      request.onsuccess = () => {
        console.log('All reports cleared successfully')
        resolve(true)
      }

      request.onerror = () => {
        console.error('Error clearing reports:', request.error)
        reject(request.error)
      }
    })
  }
}

export const indexedDBService = new IndexedDBService()
