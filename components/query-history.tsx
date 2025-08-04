"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  History,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  TrendingUp,
  Eye,
  FileText,
  Database,
} from "lucide-react"
import { exportToJSON, exportToCSV } from "@/lib/storage"

interface QueryHistoryProps {
  queryHistory: any[]
  onViewDetails: (item: any) => void
}

export default function QueryHistory({ queryHistory, onViewDetails }: QueryHistoryProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case "Approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Rejected":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  const getDecisionBadge = (decision: string) => {
    switch (decision) {
      case "Approved":
        return (
          <Badge className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 border-green-300 dark:border-green-700">
            Approved
          </Badge>
        )
      case "Rejected":
        return (
          <Badge className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300 border-red-300 dark:border-red-700">
            Rejected
          </Badge>
        )
      case "Pending":
        return (
          <Badge className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700">
            Pending
          </Badge>
        )
      default:
        return <Badge variant="secondary">{decision}</Badge>
    }
  }

  const filteredHistory = queryHistory.filter((item) => {
    const matchesSearch = item.query.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || item.decision.toLowerCase() === filterStatus
    return matchesSearch && matchesStatus
  })

  const sortedHistory = [...filteredHistory].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      case "confidence":
        return (b.confidence || 0) - (a.confidence || 0)
      case "processing-time":
        return (a.processingTime || 0) - (b.processingTime || 0)
      default:
        return 0
    }
  })

  const totalApproved = queryHistory.filter((q) => q.decision === "Approved").length
  const totalRejected = queryHistory.filter((q) => q.decision === "Rejected").length
  const avgConfidence =
    queryHistory.length > 0
      ? ((queryHistory.reduce((sum, q) => sum + (q.confidence || 0), 0) / queryHistory.length) * 100).toFixed(1)
      : 0
  const avgProcessingTime =
    queryHistory.length > 0
      ? (queryHistory.reduce((sum, q) => sum + (q.processingTime || 0), 0) / queryHistory.length).toFixed(1)
      : 0

  const handleExportJSON = () => {
    exportToJSON(queryHistory, `llm-query-history-${new Date().toISOString().split("T")[0]}`)
  }

  const handleExportCSV = () => {
    exportToCSV(queryHistory, `llm-query-history-${new Date().toISOString().split("T")[0]}`)
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <History className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{queryHistory.length}</p>
                <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">Total Queries</p>
                <p className="text-xs text-blue-600 dark:text-blue-400">Stored permanently</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
              <div>
                <p className="text-2xl font-bold text-green-900 dark:text-green-100">{totalApproved}</p>
                <p className="text-sm text-green-700 dark:text-green-300 font-medium">Approved</p>
                <p className="text-xs text-green-600 dark:text-green-400">
                  Success rate: {queryHistory.length > 0 ? ((totalApproved / queryHistory.length) * 100).toFixed(0) : 0}
                  %
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <XCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
              <div>
                <p className="text-2xl font-bold text-red-900 dark:text-red-100">{totalRejected}</p>
                <p className="text-sm text-red-700 dark:text-red-300 font-medium">Rejected</p>
                <p className="text-xs text-red-600 dark:text-red-400">
                  Rejection rate:{" "}
                  {queryHistory.length > 0 ? ((totalRejected / queryHistory.length) * 100).toFixed(0) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              <div>
                <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">{avgConfidence}%</p>
                <p className="text-sm text-purple-700 dark:text-purple-300 font-medium">Avg Confidence</p>
                <p className="text-xs text-purple-600 dark:text-purple-400">AI reliability score</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <History className="h-5 w-5" />
            <span>Query History & Analytics</span>
            <Badge variant="secondary" className="ml-2 flex items-center space-x-1">
              <Database className="h-3 w-3" />
              <span>Persistent Storage</span>
            </Badge>
          </CardTitle>
          <CardDescription>
            Comprehensive view of all processed queries with advanced filtering, analysis capabilities, and permanent
            storage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search queries, entities, or decisions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Sort by Date</SelectItem>
                <SelectItem value="confidence">Sort by Confidence</SelectItem>
                <SelectItem value="processing-time">Sort by Speed</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={handleExportJSON}
                className="flex items-center space-x-2 bg-transparent"
              >
                <Download className="h-4 w-4" />
                <span>JSON</span>
              </Button>
              <Button
                variant="outline"
                onClick={handleExportCSV}
                className="flex items-center space-x-2 bg-transparent"
              >
                <FileText className="h-4 w-4" />
                <span>CSV</span>
              </Button>
            </div>
          </div>

          {/* Query History List */}
          <div className="space-y-4">
            {sortedHistory.length > 0 ? (
              sortedHistory.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-lg p-5 hover:shadow-md transition-all duration-200 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-gray-100 mb-2 leading-relaxed">{item.query}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{new Date(item.timestamp).toLocaleString()}</span>
                        </span>
                        {item.processingTime && <span>Processing: {item.processingTime}s</span>}
                        {item.confidence && <span>Confidence: {(item.confidence * 100).toFixed(0)}%</span>}
                        <span className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                          <Database className="h-3 w-3" />
                          <span>Stored</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      {getDecisionBadge(item.decision)}
                      {item.amount && (
                        <Badge
                          variant="outline"
                          className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700"
                        >
                          {item.amount}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                      <span>Documents analyzed:</span>
                      {item.documentsUsed?.slice(0, 2).map((doc: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {doc.length > 20 ? doc.substring(0, 20) + "..." : doc}
                        </Badge>
                      ))}
                      {item.documentsUsed?.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{item.documentsUsed.length - 2} more
                        </Badge>
                      )}
                    </div>

                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex items-center space-x-1"
                            onClick={() => setSelectedItem(item)}
                          >
                            <Eye className="h-4 w-4" />
                            <span>View Details</span>
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Query Analysis Details</DialogTitle>
                            <DialogDescription>Complete analysis results for this query</DialogDescription>
                          </DialogHeader>
                          {selectedItem && (
                            <div className="space-y-6">
                              {/* Query Info */}
                              <div>
                                <h4 className="font-semibold mb-2">Original Query</h4>
                                <p className="text-sm bg-gray-50 dark:bg-gray-800 p-3 rounded border-l-4 border-blue-500">
                                  {selectedItem.query}
                                </p>
                              </div>

                              {/* Decision */}
                              <div className="grid grid-cols-3 gap-4">
                                <div className="text-center p-4 border rounded-lg">
                                  <p className="text-lg font-bold">{selectedItem.decision}</p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">Decision</p>
                                </div>
                                <div className="text-center p-4 border rounded-lg">
                                  <p className="text-lg font-bold">{selectedItem.amount || "N/A"}</p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                                </div>
                                <div className="text-center p-4 border rounded-lg">
                                  <p className="text-lg font-bold">{(selectedItem.confidence * 100).toFixed(0)}%</p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">Confidence</p>
                                </div>
                              </div>

                              {/* Entities */}
                              {selectedItem.entities && (
                                <div>
                                  <h4 className="font-semibold mb-2">Extracted Entities</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {Object.entries(selectedItem.entities).map(
                                      ([key, value]) =>
                                        value && (
                                          <Badge key={key} variant="outline" className="text-xs">
                                            {key}: {value as string}
                                          </Badge>
                                        ),
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* Justification */}
                              {selectedItem.justification && (
                                <div>
                                  <h4 className="font-semibold mb-2">AI Justification</h4>
                                  <p className="text-sm bg-blue-50 dark:bg-blue-900/20 p-3 rounded border-l-4 border-blue-500">
                                    {selectedItem.justification}
                                  </p>
                                </div>
                              )}

                              {/* References */}
                              {selectedItem.references && selectedItem.references.length > 0 && (
                                <div>
                                  <h4 className="font-semibold mb-2">Referenced Clauses</h4>
                                  <div className="space-y-2">
                                    {selectedItem.references.map((ref: any, index: number) => (
                                      <div key={index} className="border rounded p-3">
                                        <div className="flex justify-between items-center mb-1">
                                          <Badge variant="outline">Clause {ref.clause}</Badge>
                                          <span className="text-xs text-gray-500 dark:text-gray-400">
                                            {ref.document}
                                          </span>
                                        </div>
                                        <p className="text-sm">{ref.text}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              <div className="flex justify-end space-x-2 pt-4 border-t">
                                <Button
                                  onClick={() => onViewDetails(selectedItem)}
                                  className="bg-blue-600 hover:bg-blue-700"
                                >
                                  View Full Analysis
                                </Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  {queryHistory.length === 0 ? "No Query History Yet" : "No Results Found"}
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  {queryHistory.length === 0
                    ? "Process some queries to see your analysis history here. All results are stored permanently."
                    : "Try adjusting your search or filter criteria"}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Analytics Dashboard */}
      {queryHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Query Analytics & Insights</CardTitle>
            <CardDescription>
              Detailed analysis of query patterns and system performance metrics from stored data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">Query Type Distribution</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                    <span className="text-sm font-medium">Surgery Coverage</span>
                    <Badge
                      variant="secondary"
                      className="bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200"
                    >
                      45%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-green-50 dark:bg-green-900/20 rounded">
                    <span className="text-sm font-medium">Treatment Benefits</span>
                    <Badge
                      variant="secondary"
                      className="bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200"
                    >
                      30%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-purple-50 dark:bg-purple-900/20 rounded">
                    <span className="text-sm font-medium">Policy Eligibility</span>
                    <Badge
                      variant="secondary"
                      className="bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200"
                    >
                      25%
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">Performance Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-orange-50 dark:bg-orange-900/20 rounded">
                    <span className="text-sm font-medium">Average Processing Time</span>
                    <Badge
                      variant="secondary"
                      className="bg-orange-200 dark:bg-orange-800 text-orange-800 dark:text-orange-200"
                    >
                      {avgProcessingTime}s
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded">
                    <span className="text-sm font-medium">Average Confidence</span>
                    <Badge
                      variant="secondary"
                      className="bg-indigo-200 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200"
                    >
                      {avgConfidence}%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-teal-50 dark:bg-teal-900/20 rounded">
                    <span className="text-sm font-medium">Approval Rate</span>
                    <Badge
                      variant="secondary"
                      className="bg-teal-200 dark:bg-teal-800 text-teal-800 dark:text-teal-200"
                    >
                      {queryHistory.length > 0 ? ((totalApproved / queryHistory.length) * 100).toFixed(0) : 0}%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-green-50 dark:bg-green-900/20 rounded">
                    <span className="text-sm font-medium">Data Persistence</span>
                    <Badge
                      variant="secondary"
                      className="bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200"
                    >
                      100% Stored
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
