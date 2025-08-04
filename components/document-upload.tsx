"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, File, Mail, X, CheckCircle, AlertCircle, Database } from "lucide-react"
import { useDropzone } from "react-dropzone"

interface DocumentUploadProps {
  onDocumentsUploaded: (documents: any[]) => void
  uploadedDocuments: any[]
}

export default function DocumentUpload({ onDocumentsUploaded, uploadedDocuments }: DocumentUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [currentFile, setCurrentFile] = useState("")

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setUploading(true)
      setUploadProgress(0)

      // Process each file
      for (let i = 0; i < acceptedFiles.length; i++) {
        const file = acceptedFiles[i]
        setCurrentFile(file.name)

        // Simulate processing time with more realistic delays
        await new Promise((resolve) => setTimeout(resolve, 1500))

        const processedDoc = {
          id: Date.now() + i,
          name: file.name,
          type: file.type,
          size: file.size,
          uploadedAt: new Date().toISOString(),
          status: "processed",
          chunks: Math.floor(Math.random() * 50) + 10,
          clauses: Math.floor(Math.random() * 20) + 5,
          extractedEntities: [
            "Age Requirements",
            "Coverage Limits",
            "Exclusions",
            "Waiting Periods",
            "Geographic Restrictions",
          ],
          processingTime: (Math.random() * 2 + 1).toFixed(1) + "s",
          storedPermanently: true,
        }

        const newDocs = [...uploadedDocuments, processedDoc]
        onDocumentsUploaded(newDocs)

        setUploadProgress(((i + 1) / acceptedFiles.length) * 100)
      }

      setUploading(false)
      setUploadProgress(0)
      setCurrentFile("")
    },
    [uploadedDocuments, onDocumentsUploaded],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "text/plain": [".txt"],
      "message/rfc822": [".eml"],
    },
    maxSize: 10 * 1024 * 1024, // 10MB limit
  })

  const removeDocument = (id: number) => {
    const filtered = uploadedDocuments.filter((doc) => doc.id !== id)
    onDocumentsUploaded(filtered)
  }

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) return <FileText className="h-5 w-5 text-red-600" />
    if (type.includes("word")) return <File className="h-5 w-5 text-blue-600" />
    if (type.includes("text")) return <FileText className="h-5 w-5 text-gray-600 dark:text-gray-400" />
    if (type.includes("email")) return <Mail className="h-5 w-5 text-green-600" />
    return <File className="h-5 w-5 text-gray-600 dark:text-gray-400" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className="border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Upload className="h-5 w-5" />
            <span>Document Upload & Permanent Storage</span>
          </CardTitle>
          <CardDescription>
            Upload policy documents, contracts, emails, or other text files for intelligent processing. All documents
            are stored permanently in your browser's local storage.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`rounded-lg p-8 text-center cursor-pointer transition-all duration-200 ${
              isDragActive
                ? "border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-105"
                : "border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50"
            }`}
          >
            <input {...getInputProps()} />
            <Upload
              className={`h-12 w-12 mx-auto mb-4 ${isDragActive ? "text-blue-500" : "text-gray-400 dark:text-gray-500"}`}
            />
            {isDragActive ? (
              <div>
                <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-2">Drop the files here!</p>
                <p className="text-sm text-blue-500 dark:text-blue-400">
                  Release to upload and store your documents permanently
                </p>
              </div>
            ) : (
              <div>
                <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Drag & drop files here, or click to select
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Supports PDF, DOCX, TXT, and EML files</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Maximum file size: 10MB • Files stored permanently
                </p>
              </div>
            )}
          </div>

          {uploading && (
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-blue-900 dark:text-blue-100">Processing: {currentFile}</span>
                <span className="text-sm text-blue-700 dark:text-blue-300">{Math.round(uploadProgress)}%</span>
              </div>
              <Progress value={uploadProgress} className="w-full h-2" />
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-2 flex items-center">
                <Database className="h-3 w-3 mr-1" />
                Extracting text, analyzing structure, indexing content, and storing permanently...
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Processing Capabilities */}
      <Card>
        <CardHeader>
          <CardTitle>AI Processing Capabilities</CardTitle>
          <CardDescription>
            Advanced document analysis powered by Large Language Models with permanent storage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <FileText className="h-6 w-6 text-red-600 dark:text-red-400" />
              <div>
                <p className="font-medium text-red-900 dark:text-red-100">PDF Extraction</p>
                <p className="text-xs text-red-600 dark:text-red-400">Text & metadata parsing</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <File className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="font-medium text-blue-900 dark:text-blue-100">DOCX Processing</p>
                <p className="text-xs text-blue-600 dark:text-blue-400">Structure preservation</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Mail className="h-6 w-6 text-green-600 dark:text-green-400" />
              <div>
                <p className="font-medium text-green-900 dark:text-green-100">Email Analysis</p>
                <p className="text-xs text-green-600 dark:text-green-400">Content & attachments</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Database className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              <div>
                <p className="font-medium text-purple-900 dark:text-purple-100">Permanent Storage</p>
                <p className="text-xs text-purple-600 dark:text-purple-400">Browser local storage</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Documents */}
      {uploadedDocuments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Stored Documents ({uploadedDocuments.length})</span>
              <Badge variant="secondary" className="flex items-center space-x-1">
                <Database className="h-3 w-3" />
                <span>Permanently Stored</span>
              </Badge>
            </CardTitle>
            <CardDescription>
              Documents are processed, indexed, and stored permanently for intelligent querying
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    {getFileIcon(doc.type)}
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-gray-100">{doc.name}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <span className="flex items-center space-x-1">
                          <AlertCircle className="h-3 w-3" />
                          <span>{doc.chunks} chunks</span>
                        </span>
                        <span>{doc.clauses} clauses</span>
                        <span>{formatFileSize(doc.size)}</span>
                        <span>Processed in {doc.processingTime}</span>
                        <span className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                          <Database className="h-3 w-3" />
                          <span>Stored</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant="outline"
                      className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800"
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Processed & Stored
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeDocument(doc.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
