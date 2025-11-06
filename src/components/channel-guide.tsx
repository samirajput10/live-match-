import {Badge} from '@/components/ui/badge';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {ScrollArea} from '@/components/ui/scroll-area';
import {Tv} from 'lucide-react';

type Channel = {
  number: string;
  name: string;
  nowPlaying: string;
  next: string;
};

const channels: Channel[] = [
  {number: '01', name: 'Action Max', nowPlaying: 'The Matrix', next: 'John Wick'},
  {number: '02', name: 'Comedy Central', nowPlaying: 'Friends Marathon', next: 'The Office'},
  {number: '03', name: 'Sci-Fi Universe', nowPlaying: 'Star Trek: TNG', next: 'Blade Runner 2049'},
  {number: '04', name: 'Drama Plus', nowPlaying: 'The Crown', next: 'Succession'},
  {number: '05', name: 'DocuWorld', nowPlaying: 'Planet Earth II', next: 'Our Planet'},
  {number: '06', name: 'Classic Movies', nowPlaying: 'Casablanca', next: 'The Godfather'},
  {number: '07', name: 'Indie Films', nowPlaying: 'Parasite', next: 'Moonlight'},
  {number: '08', name: 'Thriller Zone', nowPlaying: 'Se7en', next: 'The Silence of the Lambs'},
];

export function ChannelGuide() {
  return (
    <div className="flex h-full flex-col space-y-4 p-4">
      <div className="flex items-center gap-2">
        <Tv className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Channel Guide</h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-4 pr-4">
          {channels.map(channel => (
            <Card key={channel.number} className="bg-background/50 transition-colors hover:bg-accent/50">
              <CardHeader className="p-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    {channel.number} - {channel.name}
                  </CardTitle>
                  <Badge variant="destructive">Live</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Now:</span> {channel.nowPlaying}
                </p>
                <p>
                  <span className="font-semibold text-foreground">Next:</span> {channel.next}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
