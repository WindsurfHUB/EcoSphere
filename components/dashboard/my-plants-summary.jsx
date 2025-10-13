'use client';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const statusVariantMap = {
    healthy: 'default',
    'needs-water': 'destructive',
    'needs-light': 'destructive',
    watering: 'secondary',
    dehydrated: 'destructive',
    overwatered: 'destructive',
    'needs-care': 'destructive'
}

const statusTextMap = {
    'healthy': 'สมบูรณ์',
    'needs-water': 'ต้องการดูแล',
    'needs-light': 'ต้องการดูแล',
    'watering': 'กำลังรดน้ำ',
    'dehydrated': 'ต้องการดูแล',
    'overwatered': 'น้ำมากไป',
    'needs-care': 'ต้องการดูแล'
}


export function MyPlantsSummary({ plants }) {
  const getImage = (imageId) => {
    return PlaceHolderImages.find(img => img.id === imageId);
  }

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl tracking-tight">สรุปภาพรวมฟาร์ม</CardTitle>
        <CardDescription>ภาพรวมของพืชในฟาร์มของคุณ</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {plants.map((plant) => {
                 const img = getImage(plant.imageId || 'plant-generic');
                 return (
                    <div key={plant.id} className="flex flex-col items-center text-center p-4 rounded-lg border bg-card hover:bg-muted/50 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                        {img && 
                            <div className="relative w-16 h-16 rounded-full overflow-hidden mb-2 ring-2 ring-muted">
                                <Image
                                    src={img.imageUrl}
                                    alt={plant.name}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={img.imageHint}
                                />
                            </div>
                        }
                        <div className="font-semibold">{plant.name}</div>
                        <div className="text-xs text-muted-foreground">{plant.species}</div>
                        <Badge variant={statusVariantMap[plant.status]} className="mt-2 shadow-sm">{statusTextMap[plant.status] || 'ต้องการดูแล'}</Badge>
                    </div>
                 )
            })}
        </div>
      </CardContent>
    </Card>
  );
}
