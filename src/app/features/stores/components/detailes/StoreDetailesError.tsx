import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function StoreDetailesError({ error }: { error: string }) {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">خطأ</CardTitle>
          <CardDescription>
            {error || 'لم يتم العثور على المتجر'}
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
