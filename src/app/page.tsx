import {VideoPlayer} from '@/components/video-player';
import {ChannelGuide} from '@/components/channel-guide';
import {AiRecommendations} from '@/components/ai-recommendations';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';
import {Tv, Sparkles} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground md:flex-row">
      <main className="flex flex-1 flex-col p-2 md:p-4">
        <header className="mb-2 md:mb-4">
          <h1 className="flex items-center gap-3 text-2xl font-bold text-primary md:text-4xl">
            <svg
              role="img"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 fill-current md:h-8 md:w-8"
            >
              <title>StreamView</title>
              <path d="M21.282 2.72a.5.5 0 0 0-.564-.002L.53 11.716a.5.5 0 0 0 .002.898l8.28 2.76 2.76 8.28a.5.5 0 0 0 .898.002L21.48 3.284a.5.5 0 0 0-.198-.564zM9.44 13.318l8.603-5.735-5.736 8.603-2.867-2.868z" />
            </svg>
            StreamView
          </h1>
        </header>
        <div className="min-h-0 flex-1">
          <VideoPlayer />
        </div>
      </main>

      <aside className="flex h-[50vh] w-full shrink-0 flex-col border-t border-border md:h-screen md:w-[400px] md:border-l md:border-t-0">
        <Tabs defaultValue="guide" className="flex h-full flex-col">
          <TabsList className="m-2 grid w-full grid-cols-2">
            <TabsTrigger value="guide">
              <Tv className="mr-2 h-4 w-4" />
              Guide
            </TabsTrigger>
            <TabsTrigger value="ai">
              <Sparkles className="mr-2 h-4 w-4" />
              AI Recs
            </TabsTrigger>
          </TabsList>
          <TabsContent value="guide" className="mt-0 flex-1 overflow-auto data-[state=inactive]:hidden">
            <ChannelGuide />
          </TabsContent>
          <TabsContent value="ai" className="mt-0 flex-1 overflow-auto data-[state=inactive]:hidden">
            <AiRecommendations />
          </TabsContent>
        </Tabs>
      </aside>
    </div>
  );
}
