import React, { useState } from 'react'
import { Button } from './ui/button'
import { Link } from 'react-router-dom'
import { FileText, BarChart3, Settings, ArrowRight, Plus, ArrowUp, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { 
  InputGroup, 
  InputGroupInput, 
  InputGroupTextarea, 
  InputGroupAddon, 
  InputGroupText, 
  InputGroupButton 
} from './ui/input-group'
import { Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from './ui/dropdown-menu'
import { Separator } from './ui/separator'
import { useReports } from '../contexts/ReportContext'

const Home = () => {
  const { generateReport, loading, error } = useReports()
  const [formData, setFormData] = useState({
    url: '',
    painPoints: ''
  })
  const [success, setSuccess] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    setSuccess(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.url.trim() || !formData.painPoints.trim()) {
      return
    }

    try {
      const userInput = `${formData.url}, pain points are ${formData.painPoints}`
      const report = await generateReport(userInput)
      
      setSuccess(true)
      setFormData({ url: '', painPoints: '' })
      
      // Redirect to the generated report
      window.location.href = `/report/${encodeURIComponent(report.target_url)}`
    } catch (err) {
      console.error('Failed to generate report:', err)
    }
  }

  return (
    <div className="p-6 h-screen flex items-center justify-center w-full">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
          Infera - AI Powered Website Analysis
          </h1>
          <p className="text-lg text-muted-foreground">
            Enter a URL and describe your pain points to generate a comprehensive report
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center">
            <AlertCircle className="h-5 w-5 text-destructive mr-3" />
            <span className="text-destructive">{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center dark:bg-green-900/20 dark:border-green-800/30">
            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
            <span className="text-green-800 dark:text-green-200">Report generated successfully! Redirecting...</span>
          </div>
        )}

        {/* Input Forms */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* URL Input */}
          <div className="bg-card p-6 rounded-lg shadow-sm border border-border space-y-3">
            {/* <h3 className="text-lg font-semibold text-gray-900 mb-4">Website URL</h3> */}
            <InputGroup className="border-border border-primary">
              <InputGroupText className="text-primary bg-muted">https://</InputGroupText>
              <InputGroupInput 
                placeholder="example.com" 
                value={formData.url}
                onChange={(e) => handleInputChange('url', e.target.value)}
                required
              />
              <InputGroupAddon align="inline-end">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <InputGroupButton type="button" className="rounded-full" size="icon-xs">
                      <FileText className="h-4 w-4" />
                    </InputGroupButton>
                  </TooltipTrigger>
                  <TooltipContent>Enter the website URL you want to analyze</TooltipContent>
                </Tooltip>
              </InputGroupAddon>
            </InputGroup>

            {/* <h3 className="text-lg font-semibold text-gray-900 mb-4">Pain Points & Requirements</h3> */}
            <div className="space-y-3">
              <InputGroup>
                <InputGroupTextarea 
                  placeholder="Describe the pain points, issues, or specific areas you want the report to focus on..."
                  value={formData.painPoints}
                  onChange={(e) => handleInputChange('painPoints', e.target.value)}
                  required
                />
              </InputGroup>
             
            </div>
          </div>

          {/* Generate Button */}
          <div className="text-center">
            <Button 
              type="submit" 
              size="lg" 
              className="px-8 py-3"
              disabled={loading || !formData.url.trim() || !formData.painPoints.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating Report...
                </>
              ) : (
                <>
                  <FileText className="mr-2 h-5 w-5" />
                  Generate Report
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Quick Actions */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/dashboard">
              <div className="bg-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center">
                  <BarChart3 className="h-8 w-8 text-primary" />
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-foreground">View Dashboard</h3>
                    <p className="text-sm text-muted-foreground">See analytics and report overview</p>
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/report/1">
              <div className="bg-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center">
                  <FileText className="h-8 w-8 text-green-600 dark:text-green-400" />
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-foreground">Sample Report</h3>
                    <p className="text-sm text-muted-foreground">View an example report</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
