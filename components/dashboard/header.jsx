import { Leaf } from 'lucide-react';
import { Nav } from './nav';
import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex flex-col items-center gap-4 border-b bg-background/80 px-4 py-3 sm:px-6 backdrop-blur-sm">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="bg-primary text-primary-foreground p-1 sm:p-2 rounded-lg sm:rounded-xl shadow-md flex items-center justify-center">
             <Image 
                src="https://scontent-bkk1-2.xx.fbcdn.net/v/t39.30808-6/250617424_112086734603323_7466764383877011465_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeESo4BYej5azG7HiJvugLyJStM5ExotuLxK0zkTGi24vNuy6mi5mfGs144zzLA15w2tVt99fllUpnmuD1OFa1aZ&_nc_ohc=k5QDZzAbni4Q7kNvwEa1eQE&_nc_oc=AdlosRFCTJBiCQ8djL1oOUv-tmJI2YSSF8d3Erc9ni_RKDFdgqZ_8iLJvi78Q7jUjw8&_nc_zt=23&_nc_ht=scontent-bkk1-2.xx&_nc_gid=rfP3gWceK6l7a7cgtuezlQ&oh=00_Afc9eSQq8-0_0_n7g6TEiy_iZgwhoqzRglGzIheRgsscfg&oe=68EE0B5F" 
                alt="School Logo" 
                width={40} 
                height={40} 
                className="rounded-md"
            />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold font-headline text-primary tracking-tight">
              สวนโรงเรียนอัจฉริยะ 🪴
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              ยินดีต้อนรับสู่ Smart farm Dashboard!
            </p>
          </div>
        </div>
      </div>
      <Nav />
    </header>
  );
}
