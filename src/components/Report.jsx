import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button } from './ui/button'
import { ArrowLeft, Trash2, Copy, FileText, Calendar, User, Loader2, AlertCircle, Edit3, Save, X } from 'lucide-react'
import { useReports } from '../contexts/ReportContext'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import MDEditor from '@uiw/react-md-editor'
import '@uiw/react-md-editor/markdown-editor.css'

const Report = () => {
  const { reportId } = useParams()
  const { getReport, updateReport, deleteReport } = useReports()
  const [reportData, setReportData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState('')
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const loadReport = async () => {
      try {
        setLoading(true)
        const decodedUrl = decodeURIComponent(reportId)
        const report = await getReport(decodedUrl)
        
        if (report) {
          setReportData(report)
          setEditedContent(report.report_output || '')
        } else {
          setError('Report not found')
        }
      } catch (err) {
        console.error('Failed to load report:', err)
        setError('Failed to load report')
      } finally {
        setLoading(false)
      }
    }

    loadReport()
  }, [reportId, getReport])

  const handleEdit = () => {
    console.log('Edit button clicked, reportData:', reportData)
    console.log('Current report_output:', reportData?.report_output)
    setIsEditing(true)
    setEditedContent(reportData.report_output || '')
  }

  const handleSave = async () => {
    if (!reportData) return
    
    setSaving(true)
    try {
      const updatedReport = {
        ...reportData,
        report_output: editedContent,
        updatedAt: new Date().toISOString()
      }
      
      await updateReport(updatedReport)
      setReportData(updatedReport)
      setIsEditing(false)
    } catch (err) {
      console.error('Failed to save report:', err)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditedContent(reportData.report_output || '')
  }

  const handleDelete = async () => {
    if (!reportData) return
    
    if (window.confirm('Are you sure you want to delete this report? This action cannot be undone.')) {
      try {
        await deleteReport(reportData.target_url)
        // Redirect to home page after deletion
        window.location.href = '/'
      } catch (err) {
        console.error('Failed to delete report:', err)
      }
    }
  }

  const handleCopy = async () => {
    if (!reportData) return
    
    try {
      const reportText = `# Report for ${reportData.target_url}\n\n${reportData.report_output || ''}`
      await navigator.clipboard.writeText(reportText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy report:', err)
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Loading report...</span>
          </div>
        </div>
      </div>
    )
  }

  if (error || !reportData) {
    return (
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">Report Not Found</h2>
              <p className="text-muted-foreground mb-4">{error || 'The requested report could not be found.'}</p>
              <Link to="/">
                <Button variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link to="/">
            <Button variant="outline" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Report for {reportData.target_url}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">
                {reportData.research_summary ? 'Comprehensive analysis and insights' : 'Generated report with detailed findings'}
              </p>
              
              {/* Report metadata */}
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Created: {new Date(reportData.createdAt).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  URL: {reportData.target_url}
                </div>
                <div className="flex items-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    {reportData.report_decision || 'Completed'}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="flex space-x-3">
              {!isEditing ? (
                <>
                  <Button variant="outline" onClick={handleEdit}>
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button variant="outline" onClick={handleCopy}>
                    <Copy className="h-4 w-4 mr-2" />
                    {copied ? 'Copied!' : 'Copy'}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleDelete}
                    className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="default" onClick={handleSave} disabled={saving}>
                    {saving ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4 mr-2" />
                    )}
                    {saving ? 'Saving...' : 'Save'}
                  </Button>
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Report content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg shadow-sm border border-border">
              <div className="px-6 py-4 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">Generated Report</h2>
              </div>
              <div className="p-6">
                {/* Editor at the top */}
                {isEditing && (
                    <div className="mb-6 border border-border rounded-lg overflow-hidden">
                      <div className="p-4 bg-muted border-b">
                        <p className="text-sm text-muted-foreground">Edit Mode - Markdown Editor</p>
                    </div>
                    <div className="p-4">
                      <textarea
                        value={editedContent}
                        onChange={(e) => setEditedContent(e.target.value)}
                        className="w-full h-96 p-4 border border-border rounded-lg resize-none font-mono text-sm bg-background text-foreground"
                        placeholder="Enter markdown content..."
                      />
                      <div className="mt-2 text-xs text-muted-foreground">
                        You can use markdown syntax: **bold**, *italic*, # headers, - lists, etc.
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-6">
                  {/* Pain Points */}
                  {reportData.pain_points && reportData.pain_points.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Identified Pain Points</h3>
                      <div className="space-y-2">
                        {reportData.pain_points.map((point, index) => (
                          <div key={index} className="flex items-center p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                            <div className="w-2 h-2 bg-destructive rounded-full mr-3"></div>
                            <span className="text-foreground">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Research Summary */}
                  {reportData.research_summary && (
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Research Summary</h3>
                      <div className="prose max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-ul:text-foreground prose-ol:text-foreground">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {reportData.research_summary}
                        </ReactMarkdown>
                      </div>
                    </div>
                  )}

                  {/* Report Output */}
                  {reportData.report_output && (
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Detailed Report</h3>
                      <div className="prose max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-ul:text-foreground prose-ol:text-foreground">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {isEditing ? editedContent : reportData.report_output}
                        </ReactMarkdown>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Report details */}
            <div className="bg-card rounded-lg shadow-sm border border-border">
              <div className="px-6 py-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground">Report Details</h3>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Target URL</p>
                  <p className="font-medium text-foreground break-all">{reportData.target_url}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Created</p>
                  <p className="font-medium text-foreground">{new Date(reportData.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    {reportData.report_decision || 'Completed'}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">User Input</p>
                  <p className="font-medium text-foreground text-sm">{reportData.user_input}</p>
                </div>
              </div>
            </div>

            {/* Pain Points Summary */}
            {reportData.pain_points && reportData.pain_points.length > 0 && (
              <div className="bg-card rounded-lg shadow-sm border border-border">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="text-lg font-semibold text-foreground">Pain Points</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-2">
                    {reportData.pain_points.map((point, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-destructive rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Report
