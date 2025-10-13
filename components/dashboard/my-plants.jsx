import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FarmPlot } from './farm-plot';
import { Leaf, Plus, Droplets, Sun, Thermometer, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const statusVariantMap = {
    healthy: 'default',
    'needs-water': 'destructive',
    'needs-light': 'destructive',
    watering: 'outline',
    dehydrated: 'destructive',
    overwatered: 'destructive',
    'needs-care': 'destructive',
}

const statusTextMap = {
    healthy: 'สมบูรณ์',
    'needs-water': 'ต้องการน้ำ',
    'needs-light': 'ต้องการแสง',
    watering: 'กำลังรดน้ำ',
    dehydrated: 'ขาดน้ำ',
    overwatered: 'น้ำมากไป',
    'needs-care': 'ต้องการดูแล',
}

const PlantNeedIndicator = ({ Icon, active, color, label }) => (
    <div 
        className={cn(
            "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300",
            active ? color : 'bg-muted/50 border-muted'
        )}
        title={label}
    >
        <Icon className={cn("w-4 h-4", active ? 'text-white' : 'text-muted-foreground')} />
    </div>
);


export function MyPlants({ plants, onPlantSelect }) {
  const totalPlotSize = plants.reduce((acc, p) => acc + p.plotSize, 0);

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-2xl tracking-tight">จัดการฟาร์ม</CardTitle>
        <CardDescription>ขนาดแปลงทั้งหมด: {totalPlotSize} ตร.ม.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 items-start">
            {plants.map((plant) => {
                const needsCare = plant.status !== 'healthy' && plant.status !== 'watering';
                return (
                    <div key={plant.id} className="flex flex-col items-center justify-start gap-2 cursor-pointer" onClick={() => onPlantSelect(plant)}>
                        <div className="relative group flex items-end border rounded-lg bg-card hover:bg-muted/50 transition-colors duration-300 p-2 aspect-square w-full">
                             <div className="absolute top-2 right-2 z-10">
                                 <Badge variant={statusVariantMap[plant.status]}>
                                    {statusTextMap[plant.status]}
                                </Badge>
                            </div>
                            <FarmPlot plant={plant} />
                        </div>
                         <div className="flex justify-center gap-2">
                            <PlantNeedIndicator Icon={Droplets} active={plant.status !== 'needs-water' && plant.status !== 'overwatered'} color="bg-sky-500 border-sky-400" label="Water" />
                            <PlantNeedIndicator Icon={Sun} active={plant.status !== 'needs-light'} color="bg-amber-400 border-amber-300" label="Sunlight" />
                            <PlantNeedIndicator Icon={Thermometer} active={plant.status !== 'dehydrated'} color="bg-green-500 border-green-400" label="Temperature" />
                        </div>
                    </div>
                )
            })}
             <Link href="/ai-suggestions" className="flex flex-col items-center justify-start gap-2">
                <div className="relative group border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center aspect-square w-full transition-all duration-300 ease-in-out hover:shadow-lg hover:border-primary cursor-pointer hover:bg-muted/50">
                    <Lightbulb className="w-12 h-12 text-muted-foreground transition-transform group-hover:scale-110"/>
                    <p className="font-bold text-lg text-muted-foreground mt-2 text-center">ค้นหาพืช</p>
                </div>
                 <div className="flex justify-center gap-2 h-8">
                    {/* Placeholder for alignment */}
                </div>
            </Link>
        </div>
      </CardContent>
    </Card>
  );
}
