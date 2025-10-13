import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, Info, Lightbulb } from 'lucide-react';

const alertConfig = {
    warning: {
        icon: AlertTriangle,
        title: 'คำเตือน',
        className: 'destructive'
    },
    info: {
        icon: Info,
        title: 'อัปเดตสถานะ',
        className: 'default'
    },
    suggestion: {
        icon: Lightbulb,
        title: 'คำแนะนำใหม่',
        className: 'suggestion'
    },
    error: {
        icon: AlertTriangle,
        title: 'ข้อผิดพลาด',
        className: 'destructive'
    }
}


export function Alerts({ alerts }) {
  return (
    <div className="space-y-4">
       <h2 className="text-2xl font-bold font-headline tracking-tight">การแจ้งเตือน</h2>
      {alerts.length > 0 ? (
        alerts.map((alert) => {
          const config = alertConfig[alert.type];
          const Icon = config.icon;
          return (
              <Alert key={alert.id} variant={config.className} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <Icon className="h-4 w-4" />
                  <AlertTitle className="font-semibold">{config.title}</AlertTitle>
                  <AlertDescription>{alert.message}</AlertDescription>
              </Alert>
          )
        })
      ) : (
        <Alert variant="default" className="shadow-lg">
            <Info className="h-4 w-4" />
            <AlertTitle className="font-semibold">ทุกอย่างเรียบร้อย</AlertTitle>
            <AlertDescription>ไม่มีการแจ้งเตือนในขณะนี้ สวนของคุณปลอดภัยดี!</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
