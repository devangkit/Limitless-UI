import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'
import { FileText, BarChart3, Settings, ArrowRight, TrendingUp, Users, DollarSign, Activity, Trash2 } from 'lucide-react'
import { useReports } from '../contexts/ReportContext'

const Dashboard = () => {
  const { reports, deleteReport, clearAllReports } = useReports()

  const handleDeleteReport = async (url) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      await deleteReport(url)
    }
  }

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to delete all reports? This action cannot be undone.')) {
      await clearAllReports()
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Dashboard
              </h1>
              <p className="text-lg text-muted-foreground">
                Overview of your reports and analytics
              </p>
            </div>
            {reports.length > 0 && (
              <Button 
                variant="outline" 
                onClick={handleClearAll}
                className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-primary" />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-foreground">Total Reports</h3>
                <p className="text-3xl font-bold text-primary">{reports.length}</p>
                <p className="text-sm text-muted-foreground">Generated reports</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-foreground">Success Rate</h3>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                  {reports.length > 0 ? Math.round((reports.filter(r => r.report_decision === 'accept').length / reports.length) * 100) : 0}%
                </p>
                <p className="text-sm text-muted-foreground">Accepted reports</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-foreground">Unique URLs</h3>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  {new Set(reports.map(r => r.target_url)).size}
                </p>
                <p className="text-sm text-muted-foreground">Analyzed websites</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-foreground">This Month</h3>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                  {reports.filter(r => {
                    const reportDate = new Date(r.createdAt)
                    const now = new Date()
                    return reportDate.getMonth() === now.getMonth() && reportDate.getFullYear() === now.getFullYear()
                  }).length}
                </p>
                <p className="text-sm text-muted-foreground">Reports generated</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-card rounded-lg shadow-sm border border-border">
          <div className="px-6 py-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Recent Reports</h2>
              {reports.length > 0 && (
                <span className="text-sm text-muted-foreground">{reports.length} reports</span>
              )}
            </div>
          </div>
          <div className="p-6">
            {reports.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No reports yet</h3>
                <p className="text-muted-foreground mb-4">Generate your first report to get started</p>
                <Link to="/">
                  <Button variant="default">
                    Generate Report
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center flex-1 min-w-0">
                      <FileText className="h-5 w-5 text-muted-foreground mr-3 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-medium text-foreground truncate">{report.target_url}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                            {report.pain_points?.length || 0} pain points
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        report.report_decision === 'accept' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                      }`}>
                        {report.report_decision || 'Completed'}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReport(report.target_url)}
                        className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Link to={`/report/${encodeURIComponent(report.target_url)}`}>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
