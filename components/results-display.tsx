"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Clock,
  Target,
  Eye,
  Download,
  Share,
  BookOpen,
  Database,
} from "lucide-react"

interface ResultsDisplayProps {
  results: any
  onDocumentSelect: (document: any) => void
  onTabChange: (tab: string) => void
}

export default function ResultsDisplay({ results, onDocumentSelect, onTabChange }: ResultsDisplayProps) {
  if (!results) {
    return (
      <Card className="border-2 border-dashed border-gray-200 dark:border-gray-700">
        <CardContent className="text-center py-16">
          <AlertCircle className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">No Analysis Results Yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Process a query to see intelligent analysis results with AI-powered decision making, detailed
            justifications, and permanent storage.
          </p>
          <Button onClick={() => onTabChange("query")} size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Target className="h-4 w-4 mr-2" />
            Start Query Analysis
          </Button>
        </CardContent>
      </Card>
    )
  }

  const getDecisionIcon = (decision: string) => {
    switch (decision.toLowerCase()) {
      case "approved":
        return <CheckCircle className="h-8 w-8 text-green-600" />
      case "rejected":
        return <XCircle className="h-8 w-8 text-red-600" />
      default:
        return <AlertCircle className="h-8 w-8 text-yellow-600" />
    }
  }

  const getDecisionColor = (decision: string) => {
    switch (decision.toLowerCase()) {
      case "approved":
        return "bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 text-green-800 dark:text-green-100 border-green-200 dark:border-green-800"
      case "rejected":
        return "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 text-red-800 dark:text-red-100 border-red-200 dark:border-red-800"
      default:
        return "bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 text-yellow-800 dark:text-yellow-100 border-yellow-200 dark:border-yellow-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Main Decision Card */}
      <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getDecisionIcon(results.decision)}
              <span className="text-2xl">Decision Analysis</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{results.processingTime}</span>
              </Badge>
              <Badge variant="outline" className="flex items-center space-x-1">
                <Database className="h-3 w-3" />
                <span>Stored Permanently</span>
              </Badge>
              <Badge variant="outline">
                AI Confidence: {(Number.parseFloat(results.confidence) * 100).toFixed(0)}%
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-xl border-2 ${getDecisionColor(results.decision)}`}>
              <h3 className="font-semibold mb-2">Final Decision</h3>
              <p className="text-3xl font-bold">{results.decision}</p>
              <p className="text-sm mt-2 opacity-80">
                {results.decision === "Approved" ? "Claim meets all criteria" : "Requirements not satisfied"}
              </p>
            </div>

            {results.amount && (
              <div className="p-6 rounded-xl border-2 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 text-blue-800 dark:text-blue-100 border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold mb-2">Coverage Amount</h3>
                <p className="text-3xl font-bold">{results.amount}</p>
                <p className="text-sm mt-2 opacity-80">Maximum eligible benefit</p>
              </div>
            )}

            <div className="p-6 rounded-xl border-2 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 text-purple-800 dark:text-purple-100 border-purple-200 dark:border-purple-800">
              <h3 className="font-semibold mb-2">AI Confidence</h3>
              <p className="text-3xl font-bold">{(Number.parseFloat(results.confidence) * 100).toFixed(0)}%</p>
              <Progress value={Number.parseFloat(results.confidence) * 100} className="mt-3 h-3" />
              <p className="text-sm mt-2 opacity-80">Decision reliability score</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Query Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5" />
            <span>Query Analysis Breakdown</span>
          </CardTitle>
          <CardDescription>Original query and AI-extracted entities with context understanding</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-gray-900 dark:text-gray-100">Original Query</h4>
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border-l-4 border-blue-500">
                <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{results.query}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-gray-900 dark:text-gray-100">Extracted Entities & Context</h4>
              <div className="flex flex-wrap gap-2">
                {Object.entries(results.entities).map(
                  ([key, value]) =>
                    value && (
                      <Badge key={key} variant="outline" className="px-3 py-1 text-sm">
                        <span className="font-medium">{key}:</span> <span className="ml-1">{value as string}</span>
                      </Badge>
                    ),
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Justification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5" />
            <span>AI Decision Justification</span>
          </CardTitle>
          <CardDescription>Detailed reasoning behind the decision with policy analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-lg">{results.justification}</p>
          </div>
        </CardContent>
      </Card>

      {/* Referenced Policy Clauses */}
      <Card>
        <CardHeader>
          <CardTitle>Referenced Policy Clauses</CardTitle>
          <CardDescription>Specific policy sections and clauses analyzed for this decision</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {results.references.map((ref: any, index: number) => (
              <div key={index} className="border rounded-lg p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className="font-mono">
                      Clause {ref.clause}
                    </Badge>
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">{ref.document}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant="secondary"
                      className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300"
                    >
                      {(ref.relevanceScore * 100).toFixed(0)}% relevance
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        onDocumentSelect({ name: ref.document, clause: ref.clause })
                        onTabChange("viewer")
                      }}
                      className="hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-800 p-3 rounded border-l-4 border-blue-400">
                  {ref.text}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Semantic Search Results */}
      <Card>
        <CardHeader>
          <CardTitle>Semantic Search Results</CardTitle>
          <CardDescription>Most relevant document sections found during AI analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {results.searchResults.map((result: any, index: number) => (
              <div
                key={index}
                className="border rounded-lg p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{result.document}</span>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300"
                  >
                    Score: {(result.score * 100).toFixed(0)}%
                  </Badge>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{result.chunk}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export and Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Export & Actions</CardTitle>
          <CardDescription>
            Save, share, or export these analysis results for compliance and audit trails
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Download className="h-4 w-4" />
              <span>Export as JSON</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <FileText className="h-4 w-4" />
              <span>Generate Report</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Share className="h-4 w-4" />
              <span>Share Results</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Clock className="h-4 w-4" />
              <span>Save to History</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
