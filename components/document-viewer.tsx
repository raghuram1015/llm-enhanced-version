"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, HighlighterIcon as Highlight, ZoomIn, ZoomOut, Download, Search, BookOpen } from "lucide-react"

interface DocumentViewerProps {
  document: any
  onTabChange: (tab: string) => void
}

export default function DocumentViewer({ document, onTabChange }: DocumentViewerProps) {
  const [selectedDoc, setSelectedDoc] = useState(document?.name || "sample-policy.pdf")
  const [zoomLevel, setZoomLevel] = useState(100)
  const [highlightedClause, setHighlightedClause] = useState(document?.clause || "")

  // Mock document content with more comprehensive policy text
  const mockDocumentContent = `
# COMPREHENSIVE HEALTH INSURANCE POLICY DOCUMENT

## SECTION 1: POLICY OVERVIEW AND DEFINITIONS

### 1.1 Policy Introduction
This comprehensive health insurance policy provides extensive medical coverage for the insured person and eligible family members. The policy is designed to offer financial protection against medical expenses arising from illness, injury, and preventive care.

### 1.2 Key Definitions
- **Insured Person**: The individual named in the policy schedule
- **Family Members**: Spouse and dependent children up to age 25
- **Network Hospital**: Healthcare facilities approved by the insurance company
- **Pre-existing Condition**: Any medical condition diagnosed or treated before policy inception

## SECTION 2: ELIGIBILITY AND COVERAGE

### 2.1 Eligibility Criteria
#### 2.1(a) Age Requirements
- Minimum entry age: 18 years
- Maximum entry age: 65 years
- Dependent children covered up to age 25 years
- No upper age limit for policy renewal

#### 2.1(b) Geographic Coverage Requirements
**Coverage applies to all surgical procedures performed in approved hospitals within India and specified international locations for emergency treatments.**

### 2.2 Coverage Scope
This policy covers:
- Hospitalization expenses
- Surgical procedures
- Pre and post-hospitalization care
- Emergency ambulance services
- Diagnostic tests and procedures

## SECTION 3: WAITING PERIODS AND RESTRICTIONS

### 3.1 Standard Waiting Periods
- **General waiting period**: 30 days for illness-related treatments
- **Surgical procedures**: 60 days from policy inception date
- **Pre-existing conditions**: 24 months waiting period
- **Maternity benefits**: 10 months waiting period

### 3.2 Emergency Exceptions
Emergency procedures requiring immediate medical attention are exempt from waiting period restrictions when life-threatening conditions are involved.

## SECTION 4: SURGICAL BENEFITS AND COVERAGE

### 4.1 General Surgical Coverage
All medically necessary surgical procedures are covered subject to policy terms and conditions.

### 4.2 Specific Surgical Procedures
#### 4.2(a) Orthopedic and Joint Procedures
**Any knee surgery, including arthroscopy, ligament repair, and joint replacement, performed after 2 months of policy inception is covered up to ₹50,000 per incident. This includes all related pre-operative and post-operative care.**

Coverage includes:
- Arthroscopic procedures: Up to ₹35,000
- Ligament repairs: Up to ₹45,000
- Joint replacement surgeries: Up to ₹50,000
- Meniscus repairs: Up to ₹30,000
- Physical therapy: Up to ₹10,000 additional

#### 4.2(b) Cardiac Procedures
Heart surgeries and cardiac interventions are covered with a maximum limit of ₹2,00,000 per policy year, including:
- Bypass surgeries
- Angioplasty procedures
- Valve replacements
- Pacemaker implantations

#### 4.2(c) Dental and Oral Surgery
Dental treatments requiring hospitalization are covered up to ₹25,000 per policy year.

## SECTION 5: GEOGRAPHIC COVERAGE AND RESTRICTIONS

### 5.1 Domestic Coverage
Full coverage is provided for treatments within India at network and non-network hospitals.

### 5.2 International Coverage
#### 5.3 Emergency International Treatment
**Geographic restrictions do not apply within India for emergency procedures requiring immediate medical attention. For international treatments, emergency coverage is provided up to ₹5,00,000 with prior authorization.**

### 5.4 Preferred Provider Network
Enhanced benefits and cashless treatment available at network hospitals across major cities including:
- Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad

## SECTION 6: EXCLUSIONS AND LIMITATIONS

### 6.1 General Exclusions
The following are not covered under this policy:
- Cosmetic and aesthetic surgeries
- Experimental or investigational treatments
- Self-inflicted injuries
- War and terrorism-related injuries
- Treatment outside India without prior approval

### 6.2 Specific Medical Exclusions
- Fertility treatments and assisted reproduction
- Gender reassignment procedures
- Obesity treatment unless medically necessary
- Addiction and substance abuse treatment

## SECTION 7: CLAIMS PROCESS AND DOCUMENTATION

### 7.1 Required Documentation
For claim processing, the following documents are mandatory:
- Completed claim form
- Original hospital bills and receipts
- Discharge summary and medical reports
- Diagnostic test reports
- Policy certificate and ID proof

### 7.2 Claim Settlement Timeline
#### 7.2(a) Processing Standards
Claims will be processed and settled within 30 days of receiving complete documentation. Emergency claims are prioritized for faster processing.

### 7.3 Cashless Treatment Process
Pre-authorization for cashless treatment must be obtained at least 48 hours before planned procedures.

## SECTION 8: PREMIUM AND RENEWAL

### 8.1 Premium Payment
Annual premiums must be paid before the due date to maintain continuous coverage.

### 8.2 Grace Period
A grace period of 30 days is provided for premium payment without loss of coverage.

## SECTION 9: GRIEVANCE AND DISPUTE RESOLUTION

### 9.1 Customer Service
24/7 customer support available for policy-related queries and claim assistance.

### 9.2 Dispute Resolution
Any disputes will be resolved through arbitration as per Indian Arbitration and Conciliation Act.

---

**Policy Version**: 2024.1
**Last Updated**: January 2024
**Regulatory Approval**: IRDAI/HLT/REG/2024/001
 `

  const handleDocumentChange = (docName: string) => {
    setSelectedDoc(docName)
  }

  const highlightClause = (content: string, clause: string) => {
    if (!clause) return content

    const lines = content.split("\n")
    return lines.map((line, index) => {
      const isHighlighted =
        line.includes(clause) ||
        (clause === "4.2(a)" && (line.includes("knee surgery") || line.includes("Any knee surgery"))) ||
        (clause === "2.1(b)" && line.includes("approved hospitals")) ||
        (clause === "5.3" && line.includes("Geographic restrictions do not apply"))

      return (
        <div
          key={index}
          className={
            isHighlighted
              ? "bg-yellow-200 dark:bg-yellow-900/50 border-l-4 border-yellow-500 pl-3 py-1 my-1 rounded-r"
              : ""
          }
        >
          {line}
        </div>
      )
    })
  }

  return (
    <div className="space-y-6">
      {/* Document Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Intelligent Document Viewer</span>
          </CardTitle>
          <CardDescription>
            View and analyze policy documents with AI-powered clause highlighting and search
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Select value={selectedDoc} onValueChange={handleDocumentChange}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Select a document" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sample-policy.pdf">Health Insurance Policy.pdf</SelectItem>
                  <SelectItem value="terms-conditions.pdf">Terms and Conditions.pdf</SelectItem>
                  <SelectItem value="claims-guide.pdf">Claims Processing Guide.pdf</SelectItem>
                </SelectContent>
              </Select>

              {highlightedClause && (
                <Badge
                  variant="secondary"
                  className="flex items-center space-x-1 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300"
                >
                  <Highlight className="h-3 w-3" />
                  <span>Highlighting: Clause {highlightedClause}</span>
                </Badge>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm text-gray-500 dark:text-gray-400 min-w-[50px] text-center">{zoomLevel}%</span>
              <Button variant="outline" size="sm" onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}>
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Content */}
      {selectedDoc ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{selectedDoc}</span>
              <Badge variant="outline">AI-Enhanced Viewing</Badge>
            </CardTitle>
            <CardDescription>
              Document content with intelligent clause highlighting and contextual analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className="bg-white dark:bg-gray-900 border rounded-lg p-6 max-h-[700px] overflow-y-auto shadow-inner"
              style={{ fontSize: `${zoomLevel}%` }}
            >
              <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-900 dark:text-gray-100">
                {highlightedClause ? highlightClause(mockDocumentContent, highlightedClause) : mockDocumentContent}
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="text-center py-16">
            <FileText className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">No Document Selected</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Select a document from the dropdown above to view its content with AI-powered analysis
            </p>
            <Button variant="outline" onClick={() => onTabChange("upload")}>
              <BookOpen className="h-4 w-4 mr-2" />
              Go to Upload
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Document Analysis */}
      {selectedDoc && (
        <Card>
          <CardHeader>
            <CardTitle>AI Document Analysis</CardTitle>
            <CardDescription>Intelligent insights and statistics about this policy document</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg bg-gradient-to-b from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">47</p>
                <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">Policy Clauses</p>
                <p className="text-xs text-blue-500 dark:text-blue-400 mt-1">Identified & indexed</p>
              </div>
              <div className="text-center p-4 border rounded-lg bg-gradient-to-b from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">156</p>
                <p className="text-sm text-green-700 dark:text-green-300 font-medium">Text Chunks</p>
                <p className="text-xs text-green-500 dark:text-green-400 mt-1">For semantic search</p>
              </div>
              <div className="text-center p-4 border rounded-lg bg-gradient-to-b from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20">
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">89</p>
                <p className="text-sm text-purple-700 dark:text-purple-300 font-medium">Key Entities</p>
                <p className="text-xs text-purple-500 dark:text-purple-400 mt-1">Extracted by NLP</p>
              </div>
              <div className="text-center p-4 border rounded-lg bg-gradient-to-b from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">94%</p>
                <p className="text-sm text-orange-700 dark:text-orange-300 font-medium">Accuracy Score</p>
                <p className="text-xs text-orange-500 dark:text-orange-400 mt-1">AI confidence level</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
