"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { FileText, MessageSquare, Target, Clock, TrendingUp, CheckCircle, XCircle, Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface SystemStats {
  totalDocuments: number
  processedQueries: number
  accuracyRate: number
  avgResponseTime: number
  totalApproved: number
  totalRejected: number
}

interface StatsOverviewProps {
  stats: SystemStats
  onClearData: () => void
}

export default function StatsOverview({ stats, onClearData }: StatsOverviewProps) {
  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Total Documents */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Documents</CardTitle>
            <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stats.totalDocuments}</div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
              {stats.totalDocuments > 0 ? "Stored permanently" : "Upload documents to start"}
            </p>
          </CardContent>
        </Card>

        {/* Processed Queries */}
        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">Processed Queries</CardTitle>
            <MessageSquare className="h-4 w-4 text-green-600 dark:text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">{stats.processedQueries}</div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              {stats.processedQueries > 0 ? "Queries stored in history" : "No queries processed yet"}
            </p>
          </CardContent>
        </Card>

        {/* Accuracy Rate */}
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Accuracy Rate</CardTitle>
            <Target className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{stats.accuracyRate}%</div>
            <Progress value={stats.accuracyRate} className="mt-2 h-2" />
            <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">
              {stats.processedQueries > 0 ? "Decision accuracy" : "Process queries to see accuracy"}
            </p>
          </CardContent>
        </Card>

        {/* Average Response Time */}
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">
              Avg Response Time
            </CardTitle>
            <Clock className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{stats.avgResponseTime}s</div>
            <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
              {stats.processedQueries > 0 ? "Average processing time" : "No data available"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Query Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Query Breakdown</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Approved</span>
                </div>
                <span className="font-semibold text-green-600">{stats.totalApproved}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm">Rejected</span>
                </div>
                <span className="font-semibold text-red-600">{stats.totalRejected}</span>
              </div>
              <div className="pt-2 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Processed</span>
                  <span className="font-bold">{stats.processedQueries}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">System Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Processing Speed</span>
                  <span>
                    {stats.avgResponseTime < 3 ? "Excellent" : stats.avgResponseTime < 5 ? "Good" : "Average"}
                  </span>
                </div>
                <Progress
                  value={stats.avgResponseTime > 0 ? Math.max(20, 100 - stats.avgResponseTime * 10) : 0}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Decision Confidence</span>
                  <span>{stats.accuracyRate}%</span>
                </div>
                <Progress value={stats.accuracyRate} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>System Load</span>
                  <span>{stats.totalDocuments > 10 ? "High" : stats.totalDocuments > 5 ? "Medium" : "Low"}</span>
                </div>
                <Progress value={Math.min(100, (stats.totalDocuments / 20) * 100)} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Status & Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">System Status & Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm text-green-700 dark:text-green-300">Document Processing</span>
                <span className="text-xs bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200 px-2 py-1 rounded">
                  Online
                </span>
              </div>
              <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span className="text-sm text-blue-700 dark:text-blue-300">LLM Engine</span>
                <span className="text-xs bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <span className="text-sm text-purple-700 dark:text-purple-300">Storage System</span>
                <span className="text-xs bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200 px-2 py-1 rounded">
                  Persistent
                </span>
              </div>

              {/* Clear Data Button */}
              <div className="pt-2 border-t">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm" className="w-full">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Clear All Data
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Clear All Data</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete all uploaded documents, query history, and system data. This action
                        cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={onClearData} className="bg-red-600 hover:bg-red-700">
                        Delete Everything
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
