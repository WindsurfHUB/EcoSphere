'use client';

import { useState } from 'react';
import { getPlantRecommendations } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, Loader2, Sparkles, ChevronDown } from 'lucide-react';
import { HighlightedPlantCard } from './highlighted-plant-card';

export function PlantRecommender({ sensorData, selectedSeason }) {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setLoading(true);
    setRecommendations([]);
    const result = await getPlantRecommendations(sensorData, selectedSeason);
    setLoading(false);

    if (result.success && result.data) {
      // Sort recommendations by suitability score, descending
      const sortedRecs = result.data.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
      setRecommendations(sortedRecs);
       if (result.data.length === 0) {
        toast({
            title: 'ไม่พบพืชที่แนะนำ',
            description: 'ลองเปลี่ยนฤดูหรือรอให้สภาพแวดล้อมเหมาะสมกว่านี้',
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  const topRecommendation = recommendations.length > 0 ? recommendations[0] : null;
  const otherRecommendations = recommendations.length > 1 ? recommendations.slice(1) : [];

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-2xl tracking-tight flex items-center gap-2">
            <Lightbulb className="text-accent"/>
            AI แนะนำการปลูก
        </CardTitle>
        <CardDescription>กดปุ่มเพื่อรับคำแนะนำตามฤดูและสภาพแวดล้อมปัจจุบัน</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleGetRecommendations} disabled={loading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6 font-bold">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              กำลังวิเคราะห์...
            </>
          ) : (
             <>
              <Sparkles className="mr-2 h-5 w-5" />
              แนะนำพืชสำหรับฤดู{selectedSeason === 'hot' ? 'ร้อน' : selectedSeason === 'rainy' ? 'ฝน' : 'หนาว'}
             </>
          )}
        </Button>

        <div className="mt-6 space-y-4">
          {loading && (
              <div className="space-y-3">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
          )}

          {topRecommendation && (
            <HighlightedPlantCard recommendation={topRecommendation} />
          )}

          {otherRecommendations.length > 0 && (
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="more-suggestions">
                <AccordionTrigger>
                    <div className="flex items-center gap-2">
                        <ChevronDown className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                        <span className="font-semibold">คำแนะนำเพิ่มเติม</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-2 pt-2">
                    {otherRecommendations.map((rec, index) => (
                       <Card key={index} className="p-3">
                           <p className="font-semibold">{rec.plantName} - {rec.suitabilityScore}%</p>
                           <p className="text-sm text-muted-foreground">{rec.reasoning}</p>
                       </Card>
                    ))}
                    </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
