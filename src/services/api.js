const API_BASE_URL = 'http://localhost:8000'

class ApiService {
  async generateReport(userInput) {
    try {
      const response = await fetch(`${API_BASE_URL}/run_pipeline`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_input: userInput
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error generating report:', error)
      throw new Error('Failed to generate report. Please try again.')
    }
  }
}

export const apiService = new ApiService()
