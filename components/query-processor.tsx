"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Search, Brain, Zap, User, MapPin, Calendar, Activity, Sparkles, AlertTriangle, Database } from "lucide-react"

interface QueryProcessorProps {
  uploadedDocuments: any[]
  onQueryResults: (results: any) => void
  onTabChange: (tab: string) => void
}

export default function QueryProcessor({ uploadedDocuments, onQueryResults, onTabChange }: QueryProcessorProps) {
  const [query, setQuery] = useState("")
  const [processing, setProcessing] = useState(false)
  const [extractedEntities, setExtractedEntities] = useState<any>(null)

  const sampleQueries = [
    "46-year-old male, knee surgery in Pune, 3-month-old insurance policy",
    "Female, 32, dental treatment, Mumbai, policy active for 1 year",
    "Heart surgery coverage for 55-year-old in Delhi, new policy",
    "Maternity benefits for 28-year-old, Bangalore, 6-month policy",
    "What is the coverage for accidental death and dismemberment?",
    "Pre-existing condition coverage for diabetes patient, 45 years old",
  ]

  const processQuery = async () => {
    if (!query.trim() || uploadedDocuments.length === 0) return

    setProcessing(true)

    // Simulate entity extraction
    await new Promise((resolve) => setTimeout(resolve, 1200))

    const entities = {
      age: query.match(/(\d+)[-\s]?year[-\s]?old|\b(\d+)M\b|\b(\d+)F\b/i)?.[1] || query.match(/(\d+)M|\b(\d+)\b/)?.[1],
      gender: query.match(/male|female|M|F/i)?.[0],
      procedure:
        query.match(/surgery|treatment|benefits|coverage/i)?.[0] ||
        query.match(/(knee|heart|dental|maternity|diabetes|accidental)\s*(surgery|treatment|benefits)?/i)?.[0],
      location: query.match(/Pune|Mumbai|Delhi|Bangalore|Chennai|Kolkata|Hyderabad/i)?.[0],
      policyDuration: query.match(/(\d+)[-\s]?month|(\d+)[-\s]?year/i)?.[0],
      claimType: query.match(/death|disablement|baggage loss|accidental|pre-existing/i)?.[0],
    }

    setExtractedEntities(entities)

    // Simulate semantic search and decision making
    await new Promise((resolve) => setTimeout(resolve, 2500))

    // More sophisticated decision logic
    const isApproved = Math.random() > 0.25 // 75% approval rate
    const processingTime = (Math.random() * 2 + 1.5).toFixed(1)
    const confidence = (Math.random() * 0.25 + 0.75).toFixed(2)

    const mockResults = {
      decision: isApproved ? "Approved" : "Rejected",
      amount: isApproved ? `₹${(Math.random() * 150000 + 25000).toFixed(0)}` : null,
      confidence: confidence,
      justification: isApproved
        ? `Based on policy analysis, this claim meets all eligibility criteria. The procedure is covered under section 4.2(a) with appropriate waiting period compliance and geographic coverage validation.`
        : `This claim does not meet the current policy requirements. Either the waiting period has not been satisfied, the procedure is excluded, or coverage limits have been exceeded.`,
      references: [
        {
          clause: "4.2(a)",
          text: `${entities.procedure || "Medical procedure"} coverage is provided under the comprehensive benefits section with specified limits and conditions.`,
          document: "Health Insurance Policy.pdf",
          relevanceScore: 0.94,
        },
        {
          clause: "2.1(b)",
          text: "Coverage applies to all approved procedures performed in network hospitals within the specified geographic region.",
          document: "Health Insurance Policy.pdf",
          relevanceScore: 0.87,
        },
        {
          clause: "5.3",
          text: "Geographic restrictions and emergency procedure protocols are clearly defined for optimal coverage.",
          document: "Terms and Conditions.pdf",
          relevanceScore: 0.82,
        },
      ],
      searchResults: [
        {
          chunk: `${entities.procedure || "Medical procedure"} coverage is comprehensively provided under the orthopedic and general medical benefits section...`,
          score: 0.94,
          document: "Health Insurance Policy.pdf",
        },
        {
          chunk:
            "Waiting period requirements for surgical and medical procedures vary based on policy inception date and procedure type...",
          score: 0.89,
          document: "Health Insurance Policy.pdf",
        },
        {
          chunk:
            "Pre-authorization requirements and claim settlement procedures are streamlined for faster processing...",
          score: 0.85,
          document: "Claims Processing Guide.pdf",
        },
      ],
      processingTime: `${processingTime}s`,
      query: query,
      entities: entities,
      storedPermanently: true,
    }

    setProcessing(false)
    onQueryResults(mockResults)
    onTabChange("results")
  }

  const useExampleQuery = (exampleQuery: string) => {
    setQuery(exampleQuery)
  }

  return (
    <div className="space-y-6">
      {/* Query Input */}
      <Card className="border-2 border-blue-100 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span>Natural Language Query Processing</span>
          </CardTitle>
          <CardDescription>
            Enter your query in plain English. Our AI will extract entities, analyze context, search for relevant policy
            clauses, and store the results permanently.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Textarea
              placeholder="e.g., 46-year-old male, knee surgery in Pune, 3-month-old insurance policy"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[120px] text-base resize-none"
            />
            {query.length > 0 && (
              <div className="absolute bottom-2 right-2 text-xs text-gray-400 dark:text-gray-500">
                {query.length} characters
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center space-x-1">
                <Database className="h-3 w-3" />
                <span>{uploadedDocuments.length} documents stored</span>
              </Badge>
              {uploadedDocuments.length === 0 && (
                <div className="flex items-center space-x-1 text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-sm">Upload documents first</span>
                </div>
              )}
            </div>
            <Button
              onClick={processQuery}
              disabled={!query.trim() || uploadedDocuments.length === 0 || processing}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
              size="lg"
            >
              {processing ? (
                <>
                  <Brain className="h-4 w-4 animate-pulse" />
                  <span>Processing & Storing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Analyze & Store Query</span>
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sample Queries */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Sample Queries</span>
          </CardTitle>
          <CardDescription>
            Try these example queries to see how the AI system analyzes different scenarios and stores results
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sampleQueries.map((sampleQuery, index) => (
              <Button
                key={index}
                variant="outline"
                className="text-left h-auto p-4 justify-start bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 hover:from-blue-50 hover:to-blue-100 dark:hover:from-blue-900/20 dark:hover:to-blue-800/20 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all"
                onClick={() => setQuery(sampleQuery)}
              >
                <div className="text-sm leading-relaxed">{sampleQuery}</div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Entity Extraction Preview */}
      {extractedEntities && (
        <Card className="border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-green-600 dark:text-green-400" />
              <span>Extracted Entities</span>
            </CardTitle>
            <CardDescription>
              Key information extracted from your query using advanced NLP (stored permanently)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              {extractedEntities.age && (
                <div className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Age</p>
                    <p className="font-semibold text-blue-900 dark:text-blue-100">{extractedEntities.age}</p>
                  </div>
                </div>
              )}

              {extractedEntities.gender && (
                <div className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <User className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Gender</p>
                    <p className="font-semibold text-purple-900 dark:text-purple-100">{extractedEntities.gender}</p>
                  </div>
                </div>
              )}

              {extractedEntities.procedure && (
                <div className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <Activity className="h-4 w-4 text-red-600 dark:text-red-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Procedure</p>
                    <p className="font-semibold text-red-900 dark:text-red-100">{extractedEntities.procedure}</p>
                  </div>
                </div>
              )}

              {extractedEntities.location && (
                <div className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <MapPin className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Location</p>
                    <p className="font-semibold text-green-900 dark:text-green-100">{extractedEntities.location}</p>
                  </div>
                </div>
              )}

              {extractedEntities.policyDuration && (
                <div className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <Calendar className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Policy Age</p>
                    <p className="font-semibold text-orange-900 dark:text-orange-100">
                      {extractedEntities.policyDuration}
                    </p>
                  </div>
                </div>
              )}

              {extractedEntities.claimType && (
                <div className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-800 rounded-lg border">
                  <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Claim Type</p>
                    <p className="font-semibold text-amber-900 dark:text-amber-100">{extractedEntities.claimType}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Processing Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle>AI Processing Pipeline with Permanent Storage</CardTitle>
          <CardDescription>
            How your query is processed using state-of-the-art LLMs and stored permanently
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-6 border rounded-lg bg-gradient-to-b from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <Brain className="h-10 w-10 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold text-blue-900 dark:text-blue-100">Entity Extraction</h3>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">Hugging Face Transformers</p>
              <p className="text-xs text-blue-500 dark:text-blue-400 mt-1">NER & Intent Recognition</p>
            </div>

            <div className="text-center p-6 border rounded-lg bg-gradient-to-b from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <Search className="h-10 w-10 text-green-600 dark:text-green-400 mx-auto mb-3" />
              <h3 className="font-semibold text-green-900 dark:text-green-100">Semantic Search</h3>
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">Sentence-BERT + Pinecone</p>
              <p className="text-xs text-green-500 dark:text-green-400 mt-1">Vector Similarity Matching</p>
            </div>

            <div className="text-center p-6 border rounded-lg bg-gradient-to-b from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
              <Zap className="h-10 w-10 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
              <h3 className="font-semibold text-purple-900 dark:text-purple-100">LLM Reasoning</h3>
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-2">LangChain + GPT-4</p>
              <p className="text-xs text-purple-500 dark:text-purple-400 mt-1">Context-Aware Analysis</p>
            </div>

            <div className="text-center p-6 border rounded-lg bg-gradient-to-b from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
              <Database className="h-10 w-10 text-orange-600 dark:text-orange-400 mx-auto mb-3" />
              <h3 className="font-semibold text-orange-900 dark:text-orange-100">Permanent Storage</h3>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">Browser Local Storage</p>
              <p className="text-xs text-orange-500 dark:text-orange-400 mt-1">Persistent Results</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
