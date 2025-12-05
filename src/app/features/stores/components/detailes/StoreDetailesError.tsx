import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function StoreDetailesError({ error }: { error: string }) {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Error</CardTitle>
          <CardDescription>
            {error || 'Store not found'}
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
