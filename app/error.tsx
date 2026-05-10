'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4 opacity-20" />
        <h1 className="text-4xl font-bold text-foreground mb-2">Oops!</h1>
        <p className="text-lg text-foreground/60 mb-4">
          Something went wrong. Please try again.
        </p>
        <p className="text-sm text-foreground/50 mb-8 font-mono break-all">
          {error.message}
        </p>
        <div className="flex gap-3 justify-center">
          <Button onClick={reset}>Try Again</Button>
          <Button variant="outline" asChild>
            <a href="/">Back Home</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
