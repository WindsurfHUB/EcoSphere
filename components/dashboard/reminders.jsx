import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const reminderConfig = {
  dehydration: {
    bgColor: "bg-red-100/50 dark:bg-red-900/30",
    borderColor: "border-red-200 dark:border-red-800",
    titleColor: "text-red-800 dark:text-red-200",
  },
  notice: {
    bgColor: "bg-green-100/50 dark:bg-green-900/30",
    borderColor: "border-green-200 dark:border-green-800",
    titleColor: "text-green-800 dark:text-green-200",
  },
};

export function Reminders({ reminders }) {
  const getImage = (iconId) => {
    return PlaceHolderImages.find((img) => img.id === `${iconId}-face`);
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-2xl tracking-tight">
          Reminders
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {reminders.map((reminder) => {
          const config = reminderConfig[reminder.type];
          const iconImage = getImage(reminder.icon);
          return (
            <div
              key={reminder.id}
              className={`relative flex items-center gap-4 p-4 rounded-2xl border ${config.bgColor} ${config.borderColor} overflow-hidden`}
            >
              <div className="absolute -right-8 -top-4 opacity-10">
                <svg width="120" height="120" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M17.61,2.1C15.7,2.83 14.22,4.34 13.5,6.23C12.78,4.34 11.3,2.84 9.39,2.1C7.48,1.37 5.39,1.54 3.78,2.54C2.17,3.54 1.15,5.26 1.01,7.2C0.87,9.14 1.62,11.05 3,12.39C4,13.32 5.25,13.97 6.63,14.28C6.9,14.34 7.17,14.38 7.45,14.41C7.4,15.19 7.5,16 7.74,16.78C8,17.55 8.41,18.26 8.95,18.8C10.27,20.12 12,20.5 13.63,19.96C15.26,19.43 16.5,18.24 16.96,16.7C17.43,15.16 17.06,13.5 15.93,12.38C15.4,11.83 14.72,11.45 14,11.23C14.05,10.63 14.13,10.02 14.25,9.41C15.2,9.91 16.29,10.14 17.38,10.06C19.26,9.91 21.05,9.03 22.25,7.62C23.45,6.21 23.94,4.39 23.47,2.68C22.95,0.96 21.56,-0.12 19.84,0.05C19.24,0.12 18.66,0.3 18.14,0.6C18.1,1.05 17.89,1.6 17.61,2.1M13.83,8.04C13.5,8.04 13.17,8 12.85,7.91C12.2,9.39 11.13,10.57 9.8,11.23C9.32,11.46 8.81,11.61 8.28,11.66C7.75,11.71 7.22,11.65 6.71,11.48C5.68,11.15 4.82,10.45 4.25,9.5C3.68,8.55 3.44,7.45 3.58,6.38C3.72,5.31 4.23,4.34 5,3.64C5.77,2.94 6.74,2.54 7.77,2.5C8.8,2.46 9.81,2.81 10.63,3.48C11.45,4.15 12,5.08 12.18,6.12C12.24,6.5 12.26,6.88 12.26,7.27C12.56,7.5 12.9,7.7 13.26,7.85C13.46,7.94 13.65,8 13.83,8.04Z"
                  />
                </svg>
              </div>

              {iconImage && (
                <Image
                  src={iconImage.imageUrl}
                  alt={reminder.icon}
                  width={60}
                  height={60}
                  className="rounded-full flex-shrink-0"
                  data-ai-hint={iconImage.imageHint}
                />
              )}
              <div className="flex-grow">
                <h4 className={`font-bold text-lg ${config.titleColor}`}>
                  {reminder.title}
                </h4>
                <p className="text-sm text-foreground/80">{reminder.message}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
