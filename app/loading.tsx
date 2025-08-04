import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Card className="w-96 shadow-md">
        <CardContent className="flex flex-col items-center justify-center p-6">
          <AlertCircle className="h-10 w-10 text-blue-500 animate-spin mb-4" />
          <p className="text-lg font-semibold text-gray-800">Loading...</p>
          <p className="text-sm text-gray-500 mt-2">Please wait while the content is loading.</p>
        </CardContent>
      </Card>
    </div>
  )
}
