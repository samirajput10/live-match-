import {Card} from '@/components/ui/card';

export function VideoPlayer() {
  return (
    <Card className="h-full w-full overflow-hidden rounded-lg bg-black shadow-2xl shadow-primary/20">
      <iframe
        src="https://live.incableinternet.com/"
        title="Live Stream Player"
        className="h-full w-full border-0"
        allow="autoplay; encrypted-media"
        allowFullScreen
      ></iframe>
    </Card>
  );
}
