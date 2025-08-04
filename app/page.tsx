"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Search, FileText, Brain, History } from "lucide-react"
import DocumentUpload from "@/components/document-upload"
import QueryProcessor from "@/components/query-processor"
import ResultsDisplay from "@/components/results-display"
import DocumentViewer from "@/components/document-viewer"
import QueryHistory from "@/components/query-history"
import StatsOverview from "@/components/stats-overview"
import { ThemeToggle } from "@/components/theme-toggle"
import { useToast } from "@/hooks/use-toast"
import { saveToStorage, loadFromStorage, STORAGE_KEYS } from "@/lib/storage"

interface SystemStats {
  totalDocuments: number
  processedQueries: number
  accuracyRate: number
  avgResponseTime: number
  totalApproved: number
  totalRejected: number
}

export default function LLMDocumentProcessor() {
  const [activeTab, setActiveTab] = useState("upload")
  const [uploadedDocuments, setUploadedDocuments] = useState<any[]>([])
  const [queryResults, setQueryResults] = useState<any>(null)
  const [selectedDocument, setSelectedDocument] = useState<any>(null)
  const [queryHistory, setQueryHistory] = useState<any[]>([])
  const [systemStats, setSystemStats] = useState<SystemStats>({
    totalDocuments: 0,
    processedQueries: 0,
    accuracyRate: 0,
    avgResponseTime: 0,
    totalApproved: 0,
    totalRejected: 0,
  })
  const { toast } = useToast()

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedDocuments = loadFromStorage(STORAGE_KEYS.UPLOADED_DOCUMENTS, [])
    const savedHistory = loadFromStorage(STORAGE_KEYS.QUERY_HISTORY, [])

    setUploadedDocuments(savedDocuments)
    setQueryHistory(savedHistory)
  }, [])

  // Update stats whenever documents or queries change
  useEffect(() => {
    const totalQueries = queryHistory.length
    const approved = queryHistory.filter((q) => q.decision === "Approved").length
    const rejected = queryHistory.filter((q) => q.decision === "Rejected").length
    const accuracyRate = totalQueries > 0 ? (approved / totalQueries) * 100 : 0
    const avgResponseTime =
      totalQueries > 0
        ? queryHistory.reduce((sum, q) => sum + (Number.parseFloat(q.processingTime) || 0), 0) / totalQueries
        : 0

    const newStats = {
      totalDocuments: uploadedDocuments.length,
      processedQueries: totalQueries,
      accuracyRate: Math.round(accuracyRate),
      avgResponseTime: Math.round(avgResponseTime * 100) / 100,
      totalApproved: approved,
      totalRejected: rejected,
    }

    setSystemStats(newStats)
    saveToStorage(STORAGE_KEYS.SYSTEM_STATS, newStats)
  }, [uploadedDocuments, queryHistory])

  const handleDocumentsUploaded = (documents: any[]) => {
    setUploadedDocuments(documents)
    saveToStorage(STORAGE_KEYS.UPLOADED_DOCUMENTS, documents)
    toast({
      title: "Documents Uploaded",
      description: `${documents.length} document(s) have been processed and stored permanently.`,
    })
  }

  const handleQueryResults = (results: any) => {
    setQueryResults(results)

    // Add to query history
    const newHistoryItem = {
      id: Date.now(),
      query: results.query,
      timestamp: new Date().toISOString(),
      decision: results.decision,
      amount: results.amount,
      processingTime: Number.parseFloat(results.processingTime.replace("s", "")),
      confidence: Number.parseFloat(results.confidence),
      documentsUsed: uploadedDocuments.map((doc) => doc.name),
      entities: results.entities,
      justification: results.justification,
      references: results.references,
      searchResults: results.searchResults,
    }

    const updatedHistory = [newHistoryItem, ...queryHistory]
    setQueryHistory(updatedHistory)
    saveToStorage(STORAGE_KEYS.QUERY_HISTORY, updatedHistory)

    toast({
      title: "Query Processed & Saved",
      description: `Decision: ${results.decision}${results.amount ? ` - ${results.amount}` : ""} (Stored permanently)`,
      variant: results.decision === "Approved" ? "default" : "destructive",
    })
  }

  const handleDocumentSelect = (document: any) => {
    setSelectedDocument(document)
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
  }

  const clearAllData = () => {
    setUploadedDocuments([])
    setQueryHistory([])
    setQueryResults(null)
    setSelectedDocument(null)
    saveToStorage(STORAGE_KEYS.UPLOADED_DOCUMENTS, [])
    saveToStorage(STORAGE_KEYS.QUERY_HISTORY, [])
    toast({
      title: "Data Cleared",
      description: "All stored data has been permanently removed.",
      variant: "destructive",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto max-w-7xl p-6">
        {/* Header with Theme Toggle */}
        <div className="text-center mb-8 relative">
          <div className="absolute top-0 right-0">
            <ThemeToggle />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">LLM Document Processing System</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Intelligent document analysis using Large Language Models for policy documents, contracts, and emails with
            semantic search and automated decision making. All data is stored permanently.
          </p>
        </div>

        {/* Stats Overview */}
        <StatsOverview stats={systemStats} onClearData={clearAllData} />

        {/* Main Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white dark:bg-slate-800 shadow-sm">
            <TabsTrigger value="upload" className="flex items-center space-x-2">
              <Upload className="h-4 w-4" />
              <span>Upload</span>
            </TabsTrigger>
            <TabsTrigger value="query" className="flex items-center space-x-2">
              <Search className="h-4 w-4" />
              <span>Query</span>
            </TabsTrigger>
            <TabsTrigger value="results" className="flex items-center space-x-2">
              <Brain className="h-4 w-4" />
              <span>Results</span>
            </TabsTrigger>
            <TabsTrigger value="viewer" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Viewer</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center space-x-2">
              <History className="h-4 w-4" />
              <span>History</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upload">
            <DocumentUpload onDocumentsUploaded={handleDocumentsUploaded} uploadedDocuments={uploadedDocuments} />
          </TabsContent>

          <TabsContent value="query">
            <QueryProcessor
              uploadedDocuments={uploadedDocuments}
              onQueryResults={handleQueryResults}
              onTabChange={handleTabChange}
            />
          </TabsContent>

          <TabsContent value="results">
            <ResultsDisplay
              results={queryResults}
              onDocumentSelect={handleDocumentSelect}
              onTabChange={handleTabChange}
            />
          </TabsContent>

          <TabsContent value="viewer">
            <DocumentViewer document={selectedDocument} onTabChange={handleTabChange} />
          </TabsContent>

          <TabsContent value="history">
            <QueryHistory
              queryHistory={queryHistory}
              onViewDetails={(item) => {
                setQueryResults(item)
                setActiveTab("results")
              }}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
