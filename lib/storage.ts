// Local storage utilities for persistent data
export const STORAGE_KEYS = {
  UPLOADED_DOCUMENTS: "llm-doc-processor-documents",
  QUERY_HISTORY: "llm-doc-processor-history",
  SYSTEM_STATS: "llm-doc-processor-stats",
}

export const saveToStorage = (key: string, data: any) => {
  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(data))
    }
  } catch (error) {
    console.error("Error saving to localStorage:", error)
  }
}

export const loadFromStorage = (key: string, defaultValue: any = null) => {
  try {
    if (typeof window !== "undefined") {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    }
    return defaultValue
  } catch (error) {
    console.error("Error loading from localStorage:", error)
    return defaultValue
  }
}

export const clearStorage = (key: string) => {
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(key)
    }
  } catch (error) {
    console.error("Error clearing localStorage:", error)
  }
}

export const exportToJSON = (data: any[], filename: string) => {
  const exportData = {
    metadata: {
      exportDate: new Date().toISOString(),
      exportedBy: "LLM Document Processing System",
      version: "1.0.0",
      totalRecords: data.length,
      exportFormat: "JSON",
      description: "Complete query history export with detailed analysis results",
    },
    systemInfo: {
      platform: "Web Application",
      storageType: "Browser LocalStorage",
      features: ["AI Entity Extraction", "Semantic Search", "Decision Analysis", "Policy Clause Matching"],
    },
    statistics: {
      totalQueries: data.length,
      approvedQueries: data.filter((q) => q.decision === "Approved").length,
      rejectedQueries: data.filter((q) => q.decision === "Rejected").length,
      averageConfidence:
        data.length > 0
          ? ((data.reduce((sum, q) => sum + (q.confidence || 0), 0) / data.length) * 100).toFixed(2) + "%"
          : "0%",
      averageProcessingTime:
        data.length > 0
          ? (data.reduce((sum, q) => sum + (q.processingTime || 0), 0) / data.length).toFixed(2) + "s"
          : "0s",
      dateRange: {
        earliest:
          data.length > 0
            ? new Date(Math.min(...data.map((q) => new Date(q.timestamp).getTime()))).toISOString()
            : null,
        latest:
          data.length > 0
            ? new Date(Math.max(...data.map((q) => new Date(q.timestamp).getTime()))).toISOString()
            : null,
      },
    },
    queryAnalysis: {
      byDecision: {
        approved: data
          .filter((q) => q.decision === "Approved")
          .map((q) => ({
            id: q.id,
            query: q.query,
            amount: q.amount,
            confidence: q.confidence,
            timestamp: q.timestamp,
            processingTime: q.processingTime,
            entities: q.entities,
            justification: q.justification,
            references: q.references,
          })),
        rejected: data
          .filter((q) => q.decision === "Rejected")
          .map((q) => ({
            id: q.id,
            query: q.query,
            confidence: q.confidence,
            timestamp: q.timestamp,
            processingTime: q.processingTime,
            entities: q.entities,
            justification: q.justification,
            references: q.references,
          })),
      },
      byConfidenceLevel: {
        high: data.filter((q) => q.confidence >= 0.8),
        medium: data.filter((q) => q.confidence >= 0.6 && q.confidence < 0.8),
        low: data.filter((q) => q.confidence < 0.6),
      },
      entityAnalysis: {
        mostCommonEntities: extractEntityFrequency(data),
        procedureTypes: extractProcedureTypes(data),
        locationDistribution: extractLocationDistribution(data),
        ageGroups: extractAgeGroups(data),
      },
    },
    detailedRecords: data.map((item) => ({
      queryInfo: {
        id: item.id,
        originalQuery: item.query,
        timestamp: item.timestamp,
        formattedDate: new Date(item.timestamp).toLocaleString(),
      },
      aiAnalysis: {
        decision: item.decision,
        coverageAmount: item.amount || "Not Applicable",
        confidenceScore: item.confidence ? (item.confidence * 100).toFixed(1) + "%" : "N/A",
        processingTime: item.processingTime + "s",
        justification: item.justification,
      },
      extractedEntities: item.entities || {},
      documentAnalysis: {
        documentsAnalyzed: item.documentsUsed || [],
        referencedClauses: item.references || [],
        semanticSearchResults: item.searchResults || [],
      },
      technicalDetails: {
        entityExtractionMethod: "Hugging Face Transformers + NER",
        semanticSearchEngine: "Sentence-BERT + Vector Similarity",
        decisionEngine: "LangChain + GPT-4 Reasoning",
        storageMethod: "Browser LocalStorage",
      },
    })),
  }

  const jsonString = JSON.stringify(exportData, null, 2)
  const blob = new Blob([jsonString], { type: "application/json" })
  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.download = `${filename}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export const exportToCSV = (data: any[], filename: string) => {
  // Create comprehensive CSV with multiple sections
  const csvSections = []

  // Header section
  csvSections.push("# LLM Document Processing System - Query History Export")
  csvSections.push(`# Export Date: ${new Date().toLocaleString()}`)
  csvSections.push(`# Total Records: ${data.length}`)
  csvSections.push(`# Export Format: CSV`)
  csvSections.push("")

  // Summary statistics
  csvSections.push("## SUMMARY STATISTICS")
  csvSections.push("Metric,Value")
  csvSections.push(`Total Queries,${data.length}`)
  csvSections.push(`Approved Queries,${data.filter((q) => q.decision === "Approved").length}`)
  csvSections.push(`Rejected Queries,${data.filter((q) => q.decision === "Rejected").length}`)
  csvSections.push(
    `Approval Rate,${data.length > 0 ? ((data.filter((q) => q.decision === "Approved").length / data.length) * 100).toFixed(1) : 0}%`,
  )
  csvSections.push(
    `Average Confidence,${data.length > 0 ? ((data.reduce((sum, q) => sum + (q.confidence || 0), 0) / data.length) * 100).toFixed(1) : 0}%`,
  )
  csvSections.push(
    `Average Processing Time,${data.length > 0 ? (data.reduce((sum, q) => sum + (q.processingTime || 0), 0) / data.length).toFixed(2) : 0}s`,
  )
  csvSections.push("")

  // Main data section
  csvSections.push("## DETAILED QUERY RECORDS")

  const headers = [
    "Query ID",
    "Timestamp",
    "Formatted Date",
    "Original Query",
    "Decision",
    "Coverage Amount",
    "Confidence Score (%)",
    "Processing Time (s)",
    "Age Entity",
    "Gender Entity",
    "Procedure Entity",
    "Location Entity",
    "Policy Duration",
    "Claim Type",
    "Documents Used",
    "Referenced Clauses",
    "AI Justification",
    "Search Results Count",
    "Storage Status",
  ]

  csvSections.push(headers.join(","))

  // Data rows
  data.forEach((item) => {
    const row = [
      item.id || "",
      item.timestamp || "",
      item.timestamp ? new Date(item.timestamp).toLocaleString() : "",
      `"${(item.query || "").replace(/"/g, '""')}"`,
      item.decision || "",
      item.amount || "N/A",
      item.confidence ? (item.confidence * 100).toFixed(1) : "N/A",
      item.processingTime || "N/A",
      item.entities?.age || "",
      item.entities?.gender || "",
      item.entities?.procedure || "",
      item.entities?.location || "",
      item.entities?.policyDuration || "",
      item.entities?.claimType || "",
      item.documentsUsed ? `"${item.documentsUsed.join("; ")}"` : "",
      item.references ? `"${item.references.map((r: any) => `Clause ${r.clause}`).join("; ")}"` : "",
      `"${(item.justification || "").replace(/"/g, '""')}"`,
      item.searchResults ? item.searchResults.length : 0,
      "Permanently Stored",
    ]
    csvSections.push(row.join(","))
  })

  // Entity analysis section
  csvSections.push("")
  csvSections.push("## ENTITY ANALYSIS")
  csvSections.push("Entity Type,Count,Percentage")

  const entityStats = extractEntityFrequency(data)
  Object.entries(entityStats).forEach(([entity, count]) => {
    const percentage = data.length > 0 ? (((count as number) / data.length) * 100).toFixed(1) : 0
    csvSections.push(`${entity},${count},${percentage}%`)
  })

  // Decision breakdown section
  csvSections.push("")
  csvSections.push("## DECISION BREAKDOWN BY TIME")
  csvSections.push("Date,Approved,Rejected,Total")

  const dailyStats = groupByDate(data)
  Object.entries(dailyStats).forEach(([date, stats]) => {
    const s = stats as any
    csvSections.push(`${date},${s.approved},${s.rejected},${s.total}`)
  })

  const csvContent = csvSections.join("\n")
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.download = `${filename}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Helper functions for data analysis
function extractEntityFrequency(data: any[]) {
  const entityCounts: { [key: string]: number } = {}

  data.forEach((item) => {
    if (item.entities) {
      Object.entries(item.entities).forEach(([key, value]) => {
        if (value) {
          entityCounts[key] = (entityCounts[key] || 0) + 1
        }
      })
    }
  })

  return entityCounts
}

function extractProcedureTypes(data: any[]) {
  const procedures: { [key: string]: number } = {}

  data.forEach((item) => {
    if (item.entities?.procedure) {
      const proc = item.entities.procedure
      procedures[proc] = (procedures[proc] || 0) + 1
    }
  })

  return procedures
}

function extractLocationDistribution(data: any[]) {
  const locations: { [key: string]: number } = {}

  data.forEach((item) => {
    if (item.entities?.location) {
      const loc = item.entities.location
      locations[loc] = (locations[loc] || 0) + 1
    }
  })

  return locations
}

function extractAgeGroups(data: any[]) {
  const ageGroups = {
    "18-30": 0,
    "31-45": 0,
    "46-60": 0,
    "60+": 0,
  }

  data.forEach((item) => {
    if (item.entities?.age) {
      const age = Number.parseInt(item.entities.age)
      if (age >= 18 && age <= 30) ageGroups["18-30"]++
      else if (age >= 31 && age <= 45) ageGroups["31-45"]++
      else if (age >= 46 && age <= 60) ageGroups["46-60"]++
      else if (age > 60) ageGroups["60+"]++
    }
  })

  return ageGroups
}

function groupByDate(data: any[]) {
  const dailyStats: { [key: string]: { approved: number; rejected: number; total: number } } = {}

  data.forEach((item) => {
    const date = new Date(item.timestamp).toDateString()
    if (!dailyStats[date]) {
      dailyStats[date] = { approved: 0, rejected: 0, total: 0 }
    }

    dailyStats[date].total++
    if (item.decision === "Approved") {
      dailyStats[date].approved++
    } else if (item.decision === "Rejected") {
      dailyStats[date].rejected++
    }
  })

  return dailyStats
}
